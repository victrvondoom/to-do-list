import {sobData} from './sob-data.js';

const {years,organizations,projects,followups,sources} = sobData;
const checkedPrs = new Map(sobData.prChecks.map(item=>[item.url.toLowerCase(),item]));
const orgById = new Map(organizations.map(org=>[org.id,org]));
const byOrganization = new Map();
for (const project of projects) {
  if (!byOrganization.has(project.org)) byOrganization.set(project.org,[]);
  byOrganization.get(project.org).push(project);
}
export const sobRoute = '#open-source/program-1/history';
const base = sobRoute;
const states = {
  archive:'Archived placement',offer:'Offered idea',report:'Contributor report',proposal:'Proposal only'
};
const participation = {
  archive:'Archived project',confirmed:'Confirmed organization',offer:'Ideas listed',unknown:'Unverified',pending:'Unannounced'
};
const tabs = [
  ['organizations','Organization history'],['projects','Projects and ideas'],
  ['repositories','Repository evidence'],['followups','2027 watchlist']
];

function csvText(project) {
  return [project.year,orgById.get(project.org)?.name,project.title,states[project.status],project.contributor,
    project.mentor,project.source,(project.links??[]).join(' | '),project.note];
}
function kind(url) {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname;
    if (/\/pull\/\d+/.test(path)) return 'Pull request';
    if (/\/issues\/\d+/.test(path)) return 'Issue';
    if (/\/commit[s]?\b/.test(path)) return 'Commit history';
    if (parsed.hostname.endsWith('github.com')) return 'GitHub';
    return 'Project artifact';
  } catch {
    return 'Project artifact';
  }
}
function repository(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname==='gitea.coracle.social' && parsed.pathname.startsWith('/coracle/flotilla')) {
      return 'https://gitea.coracle.social/coracle/flotilla';
    }
    if (parsed.hostname !== 'github.com') return null;
    const parts = parsed.pathname.split('/').filter(Boolean);
    if (parts.length < 2 || ['orgs','topics','sponsors'].includes(parts[0])) return null;
    return 'https://github.com/' + parts.slice(0,2).join('/').replace(/\.git$/i,'');
  } catch {
    return null;
  }
}

export function renderSob(panel,ui,orgId,projectId) {
  const {element,button,link,linkList,sectionHead,table,note,csv} = ui;
  const heading = element('div','','sob-heading');
  heading.append(link('Open source contributions','#open-source/program-1'),sectionHead('Summer of Bitcoin'),element('p',
    'Browse organization participation, offered ideas, contributor placements, and the repositories linked to each record.'));
  panel.append(heading);
  const nav=element('nav','','sob-tabs');
  nav.setAttribute('aria-label','Summer of Bitcoin views');
  const bodies=element('div');
  panel.append(nav,bodies);
  const org = orgById.get(orgId);
  let view = org ? 'projects' : tabs.some(([id])=>id===orgId) ? orgId : 'organizations';
  let query = '';
  let year = 'all';
  let status = 'all';
  let selected = projectId ?? '';
  let page = 0;
  const limit = 25;
  let tracker = {};
  try { tracker = JSON.parse(localStorage.getItem('dayboard-sob-watchlist') ?? '{}') ?? {}; }
  catch { /* Public historical records remain available when storage is blocked. */ }

  for (const [id,title] of tabs) {
    const tab=link(title, org ? base + '/' + org.id + '/' + id : base + '/' + id);
    tab.dataset.sobTab=id;
    nav.append(tab);
  }
  if (org && tabs.some(([id])=>id===projectId)) {
    view=projectId;
    selected='';
  }
  if (org) {
    const intro=element('div','','sob-org-heading');
    const text=element('div');
    text.append(link('All organizations',base),element('h3',org.name));
    intro.append(text,linkList([
      ...(org.directory ? [{label:'Official 2026 ideas',url:org.directory}] : []),
      ...org.github.map(url=>({label:org.githubEvidence ? 'Organization GitHub' : repository(url) ? 'Directory GitHub repository' : 'Directory GitHub account',url})),
      ...(org.githubEvidence ? [{label:'GitHub account source',url:org.githubEvidence}] : []),
      ...(org.elsewhere??[])
    ]));
    panel.insertBefore(intro,nav);
  }

  function dashboardNav() {
    for (const tab of nav.children) {
      if (tab.dataset.sobTab===view) tab.setAttribute('aria-current','page');
      else tab.removeAttribute('aria-current');
    }
  }
  dashboardNav();

  function projectSource(project) {
    return link(project.status==='offer' ? 'Official idea page' : project.status==='report' ? 'Official contributor report' :
      project.status==='proposal' ? 'Applicant account' : 'Official archive',project.source);
  }
  function yearLegend() {
    const group=element('div','','sob-year-strip');
    for (const item of years) {
      const card=item.source ? link('',item.source) : element('div');
      card.className='sob-year-card';
      card.append(element('strong',String(item.year)),element('span',item.label));
      group.append(card);
    }
    return group;
  }
  function filters({withYear=false,withStatus=false}={}) {
    const bar=element('div','','toolbar sob-controls');
    const search=document.createElement('input');
    search.type='search';
    search.placeholder=view==='organizations' ? 'Find an organization…' : 'Find a project or contributor…';
    search.setAttribute('aria-label',search.placeholder.slice(0,-1));
    bar.append(search);
    search.addEventListener('input',()=>{query=search.value.trim().toLowerCase();page=0;renderData();});
    const makeSelect=(label,pairs,onChange)=>{
      const field=document.createElement('select');
      field.setAttribute('aria-label',label);
      for (const [value,name] of pairs) {
        const option=element('option',name);
        option.value=value;
        field.append(option);
      }
      field.addEventListener('change',()=>{page=0;onChange(field.value);renderData();});
      bar.append(field);
    };
    if(withYear) makeSelect('Filter by program year',[['all','All years'],...years.filter(t=>t.year<2027).map(t=>[t.year,t.year])],value=>{year=value;});
    if(withStatus) makeSelect('Filter by project status',[['all','All statuses'],...Object.entries(states)],value=>{status=value;});
    return bar;
  }
  function matchingProjects() {
    return (org ? byOrganization.get(org.id)??[] : projects).filter(p=>
      (year==='all'||String(p.year)===year)&&(status==='all'||p.status===status)&&
      (!query||[p.title,p.contributor,p.mentor,orgById.get(p.org)?.name].some(value=>value?.toLowerCase().includes(query))));
  }
  function repositoriesFor(rows) {
    const grouped=new Map();
    for (const project of rows) for (const url of project.links??[]) {
      const target=repository(url);
      if(!target) continue;
      const key=project.org+'|'+target.toLowerCase();
      if(!grouped.has(key)) grouped.set(key,{org:project.org,target,projects:new Map()});
      grouped.get(key).projects.set(project.id,project);
    }
    return [...grouped.values()].sort((a,b)=>orgById.get(a.org).name.localeCompare(orgById.get(b.org).name)||a.target.localeCompare(b.target));
  }
  function paginated(rows,renderRows) {
    const visible=rows.slice(page*limit,(page+1)*limit);
    const list=renderRows(visible);
    const nav=element('div','','sob-pagination');
    const prev=button('Previous',()=>{page--;renderData();});
    const next=button('Next',()=>{page++;renderData();});
    prev.disabled=page===0;
    next.disabled=(page+1)*limit>=rows.length;
    nav.append(prev,element('span',rows.length ? (page*limit+1)+'–'+(page*limit+visible.length)+' of '+rows.length : '0 records'),next);
    return [list,nav];
  }
  function orgTable() {
    const pool=(org ? [org] : organizations).filter(org=>!query||org.name.toLowerCase().includes(query));
    return table(['Organization or archive label',...years.map(item=>String(item.year)),'GitHub or project host'],pool.map(org=>[
      link(org.name,base+'/'+org.id),
      ...years.map(item=>{
        const state=org.participation[String(item.year)]??(item.year===2027?'pending':'unknown');
        return element('span',participation[state],'sob-status '+state);
      }),org.github.length || org.elsewhere?.length ? linkList([
        ...org.github.map(url=>({label:new URL(url).pathname.replace(/^\//,''),url})),...(org.elsewhere??[])
      ]) : 'See project evidence'
    ]));
  }
  function projectTable(rows) {
    const grid=table(['Year','Organization','Project or idea','Contributor','Mentor','Record type'],rows.map(project=>{
      const expand=button(project.title,()=>{
        selected=selected===project.id ? '' : project.id;
        history.replaceState(null,'',org ? base+'/'+org.id+(selected?'/'+selected:'') : base+'/projects'+(selected?'/'+selected:''));
        renderData();
        document.getElementById('sob-project-'+project.id)?.focus({preventScroll:true});
      });
      expand.className='event-toggle';
      expand.id='sob-project-'+project.id;
      expand.setAttribute('aria-expanded',String(project.id===selected));
      const arrow=element('span',project.id===selected?'▾':'▸');
      arrow.setAttribute('aria-hidden','true');
      expand.prepend(arrow);
      return [project.year,link(orgById.get(project.org).name,base+'/'+project.org),expand,project.contributor??'—',
        project.mentor??'—',element('span',states[project.status],'sob-status '+project.status)];
    }),'No projects match the current filters.');
    const row=rows.find(p=>p.id===selected);
    if(row){
      const details=element('tr','','event-expansion');
      const cell=element('td');
      cell.colSpan=6;
      const body=element('section','','event-drawer');
      body.append(element('h3',row.title),element('p',row.note??(row.status==='offer' ?
        'The organizer published this idea. A matching contributor placement must be verified separately.' :
        'Repository links come from the project source. Pull requests and issues are listed as evidence; their open or merged state is only asserted when stated.')));
      body.append(projectSource(row));
      if(row.links?.length) body.append(linkList(row.links.map(url=>({label:kind(url)+' · '+(repository(url)?.replace('https://github.com/','')??new URL(url).hostname),url}))));
      else body.append(element('p','No exact work repository is recorded for this row.'));
      const checked=row.links?.flatMap(url=>{
        const result=checkedPrs.get(url.toLowerCase().replace(/\/$/,''));
        return result ? [[link(result.title,result.url),result.state,result.merged?.slice(0,10)??'—']] : [];
      });
      if(checked?.length) body.append(element('h4','Pull requests checked on '+sobData.checked),table(['Pull request','Status','Merged date'],checked));
      cell.append(body);
      details.append(cell);
      grid.querySelector('#sob-project-'+CSS.escape(row.id))?.closest('tr')?.after(details);
    }
    return grid;
  }
  function repositoryTable(rows) {
    return table(['Organization','Repository','Project records','Years'],rows.map(row=>[
      link(orgById.get(row.org).name,base+'/'+row.org),link(row.target.replace('https://github.com/',''),row.target),
      linkList([...row.projects.values()].map(project=>({label:project.title,url:base+'/'+project.org+'/'+project.id}))),
      [...new Set([...row.projects.values()].map(p=>p.year))].join(', ')
    ]),'No project-linked repositories match these filters.');
  }
  function watchlist() {
    const out=element('div');
    const relevant=followups.filter(item=>!org||item.org===org.id);
    out.append(element('p','Watchlist priorities reflect documented continuity and work to investigate. 2027 participation remains unannounced.'));
    for(const item of relevant){
      const group=note(orgById.get(item.org).name,item.priority,true);
      group.open=true;
      group.append(element('p',item.detail),linkList(item.links));
      const picker=document.createElement('select');
      picker.setAttribute('aria-label','Your status for '+orgById.get(item.org).name);
      for(const label of ['Watching','Investigating','Contributing']){
        const option=element('option',label);
        picker.append(option);
      }
      picker.value=tracker[item.org]??'Watching';
      const statusText=element('small',' Status stays in this browser.');
      picker.addEventListener('change',()=>{
        tracker[item.org]=picker.value;
        try{localStorage.setItem('dayboard-sob-watchlist',JSON.stringify(tracker));}
        catch{statusText.textContent=' Browser storage unavailable.';}
      });
      group.append(picker,statusText);
      out.append(group);
    }
    if(!relevant.length) out.append(element('p','No priority note has been added for this organization.'));
    return out;
  }
  function renderData(){
    if(view==='organizations') output.replaceChildren(orgTable());
    if(view==='projects') output.replaceChildren(...paginated(matchingProjects(),projectTable));
    if(view==='repositories') output.replaceChildren(...paginated(repositoriesFor(matchingProjects()),repositoryTable));
    if(view==='followups') output.replaceChildren(watchlist());
  }
  const output=element('div');
  if(view==='organizations'){
    bodies.append(yearLegend(),linkList(followups.map(({org})=>({label:orgById.get(org).name,url:base+'/'+org}))),
      element('p','The 2021–2025 archives contain 275 visible placement records. The 2026 roster names 26 participating organizations and reports 50 selections. This tracker links 40 public contributor reports.'),
      element('p','Historical labels may refer to an organization or a project. The totals above use the published program counts.'),filters());
    bodies.append(button('Download organization history CSV',()=>csv('sob-organization-history.csv',[
      ['Organization',...years.map(y=>y.year),'Official 2026 directory','GitHub','Other project hosts'],
      ...organizations.map(org=>[org.name,...years.map(y=>participation[org.participation[y.year]??(y.year===2027?'pending':'unknown')]),org.directory,org.github.join(' | '),(org.elsewhere??[]).map(item=>item.url).join(' | ')])
    ])));
  }else if(view==='projects'){
    bodies.append(filters({withYear:true,withStatus:true}),button('Download project records CSV',()=>csv('sob-project-history.csv',[
      ['Year','Organization','Project','Record type','Contributor','Mentor','Source','Evidence links','Notes'],...matchingProjects().map(csvText)
    ])));
  }else if(view==='repositories'){
    bodies.append(element('p','These links appear in specific project archives or reports. Organization landing pages are labeled separately in the organization history.'),filters({withYear:true,withStatus:true}));
    bodies.append(button('Download repository evidence CSV',()=>csv('sob-repository-evidence.csv',[
      ['Organization','Repository','Project records','Years'],...repositoriesFor(matchingProjects()).map(r=>[orgById.get(r.org).name,r.target,[...r.projects.values()].map(p=>p.title).join(' | '),[...new Set([...r.projects.values()].map(p=>p.year))].join(' | ')])
    ])));
  }else bodies.append(button('Download watchlist CSV',()=>csv('sob-watchlist.csv',[
    ['Organization','Priority','Research note','Your status'],...followups.filter(f=>!org||f.org===org.id).map(f=>[orgById.get(f.org).name,f.priority,f.detail,tracker[f.org]??'Watching'])
  ])));
  bodies.append(output,linkList(sources));
  if(selected) {
    const index=matchingProjects().findIndex(project=>project.id===selected);
    if(index>=0) page=Math.floor(index/limit);
  }
  renderData();
  if(selected) requestAnimationFrame(()=>document.getElementById('sob-project-'+selected)?.scrollIntoView({block:'center'}));
}
