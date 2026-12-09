import {eventRows, nextAction, displayDate, programs, juspay, twitterLinkedinPrograms} from './opportunities.js';
import {featuredOrganizations, programOrganizations} from './organizations.js';
import {mountGlobe} from './globe.js';
import {eventDetails} from './event-details.js';
import {aossieResearch,cohortTiers} from './selection-research.js';
import {sobData} from './sob-data.js';
import {renderSob,sobRoute} from './sob-tracker.js';

const sections = [
  ['hackathons','Hackathons','Deadline queue','◷'],
  ['open-source','Open source contributions','Programs & organizations','◇'],
  ['bug-bounty','Bug bounty','Disclosure programs','◈'],
  ['study','DSA & college academics','Study notes & due dates','▤'],
  ['twitter-linkedin','Twitter / LinkedIn programs','Social feed shortlist','✦']
];
const $ = id => document.getElementById(id);
const storageKey = 'dayboard-opportunities-local-v1';
let local = {organizations:[],study:[],github:'',researchChecks:[],researchIndex:[],researchActions:[],twitterLinkedin:[]};
try { local = {...local,...JSON.parse(localStorage.getItem(storageKey) ?? '{}')}; }
catch { /* The public dashboard still works when local storage is unavailable. */ }
let active = '';
let message = '';

function element(tag,text = '',className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}
function button(text,action) {
  const node = element('button',text);
  node.type = 'button';
  node.addEventListener('click',action);
  return node;
}
function link(text,href) {
  const node = element('a',text);
  node.href = href;
  if (/^https:\/\//.test(href)) { node.target = '_blank'; node.rel = 'noopener noreferrer'; }
  return node;
}
function image(src,className = 'brand-icon') {
  const icon = element('img','',className);
  icon.src = src;
  icon.alt = '';
  icon.loading = 'lazy';
  return icon;
}
function brandLabel(title,src) {
  const label = element('span','','brand-label');
  if (src) label.append(image(src));
  label.append(document.createTextNode(title));
  return label;
}
function linkList(items) {
  const group = element('div','','link-list');
  for (const item of items) {
    const anchor = link(item.label,item.url);
    if (item.url.startsWith('https://github.com/') || item.url.startsWith('https://gist.github.com/')) {
      anchor.prepend(image('./assets/github.svg','link-icon'));
    }
    group.append(anchor);
  }
  return group;
}
function store() {
  try { localStorage.setItem(storageKey,JSON.stringify(local)); message = ''; }
  catch { message = 'Browser storage is unavailable. These entries are temporary.'; }
}
function table(headers,rows,empty = 'No entries yet.') {
  const wrapper = element('div','','scroll');
  const grid = element('table');
  const head = element('thead');
  const headRow = element('tr');
  for (const name of headers) {
    const heading = element('th',name);
    heading.scope = 'col';
    headRow.append(heading);
  }
  head.append(headRow);
  const body = element('tbody');
  for (const row of rows) {
    const tr = element('tr');
    for (const [column,value] of row.entries()) {
      const cell = element(column === 0 ? 'th' : 'td');
      if (column === 0) cell.scope = 'row';
      if (value instanceof Node) cell.append(value);
      else cell.textContent = value ?? '—';
      tr.append(cell);
    }
    body.append(tr);
  }
  if (!rows.length) {
    const row = element('tr');
    const cell = element('td',empty);
    cell.colSpan = headers.length;
    row.append(cell);
    body.append(row);
  }
  grid.append(head,body);
  wrapper.append(grid);
  return wrapper;
}
function note(title,subtitle,readable = false) {
  const box = element(readable ? 'details' : 'section','','subbox');
  const heading = element(readable ? 'summary' : 'h3',title,'program-summary');
  if (subtitle) heading.append(element('span',subtitle,'meta'));
  box.append(heading);
  return box;
}
function sectionHead(title,action) {
  const head = element('div','','panel-head');
  head.append(element('h2',title));
  if (action) head.append(action);
  return head;
}
function download(filename,type,text) {
  const url = URL.createObjectURL(new Blob([text],{type}));
  const anchor = element('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}
function csv(filename,rows) {
  const quote = value => {
    const content = String(value ?? '');
    const plain = /^[\t\r\n ]*[=+@-]/.test(content) ? "'" + content : content;
    return '"' + plain.replaceAll('"','""') + '"';
  };
  download(filename,'text/csv;charset=utf-8','\uFEFF' + rows.map(row => row.map(quote).join(',')).join('\r\n'));
}

const events = eventRows();
const searchAliases = {
  neo4j:'Related to Neo4j',qnx:'QNX Buildathon',hetic:'Agents for Founders Challenge',arbiter:'ArbiterX V1',
  codegeist:'CodeGist Atlassian',slay:'SlayX',twilio:'Twilio YC Hackathon',aicd:'ACD Global Hackathon',
  hackz:'Hack KZ Anna University Unstop',aadhaar:'IDathon UIDAI',contextcon:'Context Con HackerEarth'
};
const eventGroup = event => event.platform === 'Devpost' ? 'devpost' : event.platform === 'HackCulture' ? 'hackculture' : 'college';

function eventDrawer(event) {
  const evidence = eventDetails[event.id];
  const drawer = element('section','','event-drawer');
  drawer.id = 'event-detail-' + event.id;
  drawer.setAttribute('aria-label',event.title + ' details');
  drawer.append(element('h3',event.title));
  const columns = element('div','','event-columns');
  const timeline = element('div');
  timeline.append(element('h4','Schedule'));
  const stages = [];
  if (event.apply) stages.push(['Application cutoff (IST)',displayDate(event.apply)]);
  if (event.submit) stages.push(['Submission cutoff (IST)',displayDate(event.submit)]);
  if (event.reported) stages.push(['Reported cutoff (IST)',displayDate(event.reported)]);
  stages.push(...evidence.schedule);
  timeline.append(table(['Stage','Date'],stages,'Only the cutoff is published.'));
  const awards = element('div');
  awards.append(element('h4','Prizes and tracks'),element('p',evidence.pool,'event-pool'));
  const tags = element('ul','','event-tags');
  for (const track of evidence.tracks) tags.append(element('li',track));
  awards.append(tags,table(['Award','Published value'],evidence.awards,'Prize breakdown unconfirmed.'));
  columns.append(timeline,awards);
  drawer.append(columns,linkList([
    ...(event.source ? [{label:event.platform === 'Devpost' ? 'Open Devpost event' : 'Open event listing',url:event.source}] : []),
    ...evidence.links
  ]));
  return drawer;
}

function showHackathons(openEvent) {
  const intro = element('p','All 21 from your list · 10 Devpost · 1 HackCulture · 10 college email and other listings. Expand any row for schedules, prizes and tracks.');
  const explanation = element('p','The queue uses the earliest confirmed cutoff in India time. Conflicting and unverified cutoffs are listed separately from confirmed deadlines.');
  const filters = element('div','','toolbar');
  const search = element('input');
  search.type = 'search';
  search.placeholder = 'Find a hackathon…';
  search.setAttribute('aria-label','Find a hackathon');
  const select = document.createElement('select');
  select.setAttribute('aria-label','Filter hackathons');
  for (const [value,label] of [['all','All statuses'],['upcoming','Confirmed upcoming'],['review','Needs verification'],['closed','Closed']]) {
    const option = element('option',label);
    option.value = value;
    select.append(option);
  }
  const group = document.createElement('select');
  group.setAttribute('aria-label','Filter by source group');
  for (const [value,label] of [['all','All sources'],['devpost','Devpost (10)'],['hackculture','HackCulture (1)'],['college','College email and other (10)']]) {
    const option = element('option',label);
    option.value = value;
    group.append(option);
  }
  let selected = events.some(row=>row.id===openEvent) ? openEvent : null;
  const count = element('span','','meta');
  const devpost = link('Browse Devpost','https://devpost.com/hackathons');
  devpost.className = 'brand-label';
  devpost.prepend(image('./assets/devpost.svg'));
  filters.append(search,select,group,count,devpost);
  const body = element('div');
  function visible() {
    const query = search.value.toLowerCase().trim();
    return events.filter(row => (select.value === 'all' || select.value === row.status) && (group.value === 'all' || group.value === eventGroup(row)) &&
      [row.title,row.platform,row.note,searchAliases[row.id]].filter(Boolean).join(' ').toLowerCase().includes(query));
  }
  function renderRows() {
    const rows = visible();
    count.textContent = rows.length + ' of ' + events.length + ' events';
    const grid = table(['Priority','Hackathon','Next cutoff (IST)','Submission (IST)','Status','Source'],rows.map(row => {
      const title = element('div');
      const expand = button(row.title,() => {
        selected = selected === row.id ? null : row.id;
        history.replaceState(null,'',selected ? '#hackathons/' + selected : '#hackathons');
        renderRows();
        document.getElementById('event-toggle-' + row.id)?.focus({preventScroll:true});
      });
      expand.className = 'event-toggle';
      expand.id = 'event-toggle-' + row.id;
      expand.setAttribute('aria-expanded',String(row.id === selected));
      const arrow = element('span',row.id === selected ? '▾' : '▸');
      arrow.setAttribute('aria-hidden','true');
      expand.prepend(arrow);
      title.append(expand);
      const platform = brandLabel(row.platform,row.platform === 'Devpost' ? './assets/devpost.svg' : null);
      platform.classList.add('meta');
      title.append(platform);
      if (row.note) title.append(element('span',row.note,'meta'));
      const cutoff = element('div',displayDate(row.action),'deadline');
      if (row.action) cutoff.append(element('span',row.apply ? 'Registration / application' : row.review ? 'Reported date' : 'Submission','meta'));
      return [row.rank ?? '—',title,cutoff,element('span',displayDate(row.submit),'deadline'),
        element('span',row.status === 'upcoming' ? 'Upcoming' : row.status === 'closed' ? 'Closed' : 'Verify','pill ' + row.status),
        row.source ? link(row.sourceLabel ?? 'Event page',row.source) : '—'];
    }), 'No events match these filters.');
    if (selected) {
      const event = rows.find(row=>row.id===selected);
      if (event) {
        const drawerRow = element('tr','','event-expansion');
        const cell = element('td');
        cell.colSpan = 6;
        cell.append(eventDrawer(event));
        drawerRow.append(cell);
        const toggle = grid.querySelector('#event-toggle-' + CSS.escape(selected));
        toggle.setAttribute('aria-controls','event-detail-' + selected);
        toggle.closest('tr').after(drawerRow);
      }
    }
    body.replaceChildren(grid);
  }
  search.addEventListener('input',renderRows);
  select.addEventListener('change',renderRows);
  group.addEventListener('change',renderRows);
  renderRows();
  $('content').append(sectionHead('Hackathons',button('Download CSV',() => csv('dayboard-hackathons.csv',[
    ['Priority','Hackathon','Platform','Next cutoff (IST)','Submission (IST)','Status','Prize pool','Tracks','Awards','Schedule','Notes','Source'],
    ...visible().map(row => {
      const details = eventDetails[row.id];
      return [row.rank,row.title,row.platform,displayDate(row.action),displayDate(row.submit),row.status,details.pool,
        details.tracks.join(' | '),details.awards.map(pair=>pair.join(': ')).join(' | '),details.schedule.map(pair=>pair.join(': ')).join(' | '),row.note,row.source];
    })
  ]))),intro,explanation,filters,body);
  if (selected) requestAnimationFrame(()=>document.getElementById('event-toggle-' + selected)?.scrollIntoView({block:'center'}));
}
function addForm(parent,label,placeholder,save,onSaved = () => render(active,parent.id)) {
  const form = element('form');
  const field = element('label',label,'inline-label');
  const input = document.createElement('textarea');
  input.required = true;
  input.maxLength = 5000;
  input.rows = 3;
  input.placeholder = placeholder;
  field.append(input);
  const submit = element('button','Add rows','primary');
  submit.type = 'submit';
  const error = element('span','','form-alert');
  error.setAttribute('role','status');
  form.append(field,submit,error);
  form.addEventListener('submit',event => {
    event.preventDefault();
    const lines = input.value.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
    const result = save(lines);
    if (result) { error.textContent = result; return; }
    store();
    onSaved();
  });
  parent.append(form);
}
const organizationHeaders = ['Organization','Repository','Maintainers','Members','Profile','Contact details','Notes'];
const linkLabel = url => url.replace(/^https?:\/\/(?:www\.)?/,'').replace(/\/$/,'');
function organizationHref(programIndex,org) {
  return '#open-source/program-' + programIndex + '/' + org.id;
}
function organizationRow(org,programIndex) {
  const anchor = link('',organizationHref(programIndex,org));
  anchor.append(brandLabel(org.name,org.logo));
  const repositories = org.repositories ? linkList(org.repositories.map(url=>({label:linkLabel(url),url}))) : link(org.project,org.resources[0].url);
  return [anchor,repositories,org.mentors.length + ' mentors',
    org.contributor,link('GSoC ' + org.year,org.resources[3].url),link('Official Discord',org.community[0].url),org.project];
}
function curatedOrganizationRow(org) {
  const profile = org.profileRoute ? link(org.profileLabel ?? 'Profile',org.profileRoute) : (org.profileLabel ?? '—');
  return [
    org.name,
    linkList(org.repositories.map(url=>({label:linkLabel(url),url}))),
    '—',
    '—',
    profile,
    '—',
    org.notes ?? '—'
  ];
}
function researchTable(parent,title,headers,rows,exportRows = rows) {
  const head = element('div','','panel-head');
  head.append(element('h3',title),button('Download CSV',()=>csv(
    'aossie-' + title.toLowerCase().replace(/[^a-z0-9]+/g,'-') + '.csv',
    [headers,...exportRows]
  )));
  parent.append(head,table(headers,rows));
}

function datedEvidence(entry) {
  const cell = element('span',entry.date + ' ');
  cell.append(link(entry.label,entry.url));
  return cell;
}

function milestones(contributor) {
  return [contributor.firstIssue,contributor.firstPR,contributor.firstMerge];
}

function showOrganization(org,programIndex) {
  const research = aossieResearch;
  const panel = $('content');
  const title = element('div','','organization-title');
  title.append(image(org.logo,'organization-logo'));
  const heading = element('div');
  heading.append(element('h2',org.name),element('p',org.fullName));
  title.append(heading);
  panel.append(link('Google Summer of Code','#open-source/program-' + programIndex),title);
  const policy = note('2027 selection guidance');
  policy.classList.add('policy-note');
  policy.append(element('p',research.policy),linkList([
    research.sources.find(item=>item.label==='2027 draft ideas and policy'),...org.community.filter(item=>item.label!=='Stability Nexus Discord')
  ]));
  panel.append(policy);
  if (message) panel.append(element('p',message,'form-alert'));

  const master = note('Organization intelligence','',true);
  master.id = 'selection-organization';
  master.open = true;
  researchTable(master,'Organization master',['Field','Evidence'],research.organization);
  master.append(linkList(research.sources));
  panel.append(master);

  const project = note('Project intelligence','Ell-ena',true);
  project.id = 'selection-project';
  project.open = true;
  researchTable(project,'Project and mentor history',['Year','Project','Contributor','Mentor','Evidence'],
    research.history.map(row=>[row.year,row.project,row.contributor,row.mentor,link('Source',row.evidence)]),
    research.history.map(row=>[row.year,row.project,row.contributor,row.mentor,row.evidence]));
  project.append(table(['Focus','Notes'],research.project),linkList(research.projectSources));
  panel.append(project);

  const forensics = note('Contributor forensics','Three public AOSSIE cases',true);
  forensics.id = 'selection-contributors';
  forensics.open = true;
  const firstHeaders = ['Contributor','Project / year','Earliest issue found','Earliest PR opened','Earliest merge found','PRs opened / merged before selection'];
  forensics.append(element('p','Counts cover public AOSSIE-Org PRs before the published selection date for each year. They include all indexed PRs, with no quality score. Earliest activity is the earliest evidence found in this scope.'));
  researchTable(forensics,'Contributor case table',firstHeaders,
    research.contributors.map(person=>[link(person.name,'https://github.com/' + person.github),person.project + ' · ' + person.year,
      ...milestones(person).map(datedEvidence),person.opened + ' / ' + person.merged + ' before ' + person.cutoff]),
    research.contributors.map(person=>[person.name + ' (@' + person.github + ')',person.project + ' · ' + person.year,
      ...milestones(person).map(item=>item.date + ' ' + item.url),person.opened + ' / ' + person.merged + ' before ' + person.cutoff]));
  for (const person of research.contributors) {
    const card = note(person.name,person.project + ' · ' + person.year,true);
    card.append(element('p',person.review),linkList([person.reviewSource]),element('h4','Delivery evidence'),element('p',person.result));
    card.append(linkList(person.delivery));
    if (person.proposal) card.append(link('Accepted project summary',person.proposal));
    if (person.remaining) card.append(element('h4','Merge status to revisit'),element('p',person.remaining),linkList(person.remainingSources));
    forensics.append(card);
  }
  forensics.append(element('p','Reusable practice: show a reproducible problem, keep the change scoped, and answer review questions with evidence. These cases show public activity; the reasons for private selection decisions are unknown.'));
  panel.append(forensics);

  const maintainers = note('Mentor and maintainer intelligence','',true);
  maintainers.id = 'selection-maintainers';
  researchTable(maintainers,'Mentor intelligence',['Name','GitHub','Historical role and review evidence'],
    research.maintainers.map(person=>[person.name,link('@' + person.github,'https://github.com/' + person.github),person.role]),
    research.maintainers.map(person=>[person.name,'https://github.com/' + person.github,person.role]));
  maintainers.append(linkList(org.community.filter(item=>item.label!=='Stability Nexus Discord')));
  panel.append(maintainers);

  const actions = note('Personal opportunity mapping','',true);
  actions.open = true;
  actions.id = 'selection-actions';
  const actionRows = [...research.actions,...local.researchActions];
  researchTable(actions,'Personal action tracker',['Project','Skill gap / area','Next action','Status'],actionRows);
  actions.append(element('p','These are scoped starting points. No open issue was returned by the exact GitHub label search for good first issue. Confirm issue status and ownership before starting.'),
    linkList(research.opportunities));
  addForm(actions,'Add a personal action','Project | Skill gap | Next action | Status',lines=>{
    const rows=lines.map(line=>line.split('|').map(value=>value.trim()));
    if(!rows.length||rows.some(row=>row.length>4||!row[0]||!row[2])) return 'Enter a project and a next action.';
    local.researchActions.push(...rows.map(([project,skill='',next,status='Pending'])=>[project,skill,next,status||'Pending']));
  },()=>showResearchAgain());
  panel.append(actions);

  const index = note('Existing research indexes','96 profiles · 91 connections reported',true);
  index.id='selection-index';
  const profiles = local.researchIndex.filter(record=>record.dataset==='profile').length;
  const connections = local.researchIndex.filter(record=>record.dataset==='connection').length;
  index.append(element('p',profiles + ' GSoC profiles and ' + connections + ' connections imported here. The original lists were unavailable. Imports stay in this browser.'));
  index.append(table(['Tier','Target count','Research depth'],cohortTiers));
  const occurrences=new Map();
  for (const record of local.researchIndex) {
    const key=record.org.toLowerCase();
    const row=occurrences.get(key)??{name:record.org,profile:0,connection:0};
    row[record.dataset]++;
    occurrences.set(key,row);
  }
  index.append(table(['Organization','GSoC profiles','Connections'],[...occurrences.values()]
    .sort((a,b)=>(b.profile+b.connection)-(a.profile+a.connection)||a.name.localeCompare(b.name))
    .map(row=>[row.name,row.profile,row.connection]),'Import entries to compare recurring organizations.'));
  addForm(index,'Import profile and connection entries','Profile or Connection | Name | Organization | Year | Project | GitHub URL',lines=>{
    const rows=lines.map(line=>line.split('|').map(value=>value.trim()));
    if(!rows.length||rows.some(row=>row.length>6||!['profile','connection'].includes(row[0].toLowerCase())||!row[1]||!row[2])) return 'Start each row with Profile or Connection, then name and organization.';
    const key=row=>[row.dataset,row.github.replace(/\/$/,'')||row.name,row.org,row.year,row.project].join('|').toLowerCase();
    const seen=new Set(local.researchIndex.map(key));
    for(const [kind,name,org,year='',project='',github=''] of rows){
      const record={dataset:kind.toLowerCase(),name,org,year,project,github};
      const identity=key(record);
      if(!seen.has(identity)){seen.add(identity);local.researchIndex.push(record);}
    }
  },()=>showResearchAgain('selection-index'));
  panel.append(index);

  const checklist = note('Research execution checklist','',true);
  checklist.id = 'selection-checklist';
  const list = element('div','','research-checks');
  const update = element('span');
  update.setAttribute('aria-live','polite');
  function updateCount(){
    update.textContent = local.researchChecks.length + '/' + research.checklist.length + ' completed';
  }
  for (const [id,text] of research.checklist.entries()){
    const label = element('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = local.researchChecks.includes(id);
    input.addEventListener('change',()=>{
      local.researchChecks = input.checked ? [...new Set([...local.researchChecks,id])] : local.researchChecks.filter(item=>item!==id);
      store();
      updateCount();
    });
    label.append(input,document.createTextNode(text));
    list.append(label);
  }
  const reset = button('Reset checklist',()=>{
    local.researchChecks=[];
    for(const input of list.querySelectorAll('input')) input.checked=false;
    store();
    updateCount();
  });
  const checks = element('div','','check-actions');
  updateCount();
  checks.append(update,reset);
  checklist.append(checks,list);
  panel.append(checklist);
  const section = location.hash.slice(1).split('/')[3];
  if (section) {
    const detail = document.getElementById('selection-' + section);
    if (detail) {
      detail.open = true;
      requestAnimationFrame(()=>detail.scrollIntoView({block:'start'}));
    }
  }
}
function showResearchAgain(openId){
  const [section,programId,organizationId] = location.hash.slice(1).split('/');
  render(section,programId,organizationId);
  if (openId) document.getElementById(openId)?.setAttribute('open','');
}
function showOpen(openId,organizationId) {
  if (openId === 'program-1' && organizationId === 'history') {
    const [, , , orgId, projectId] = location.hash.slice(1).split('/');
    renderSob($('content'),{element,button,link,linkList,sectionHead,table,note,csv},orgId,projectId);
    return;
  }
  const organization = featuredOrganizations.find(org=>org.id===organizationId);
  const programIndex = organization ? programs.indexOf(organization.program) : -1;
  if (organization && openId === 'program-' + programIndex) {
    showOrganization(organization,programIndex);
    return;
  }
  const panel = $('content');
  if (message) panel.append(element('p',message,'form-alert'));
  panel.append(sectionHead('Open source contributions'),element('p','Open a program to browse listed organizations or add your own. Profiles and contact details you enter stay in this browser.'));
  const navLinks = [ {label:'Open Summer of Bitcoin tracker',url:sobRoute} ];
  if (local.github) navLinks.push({label:'GitHub · @' + local.github,url:'https://github.com/' + encodeURIComponent(local.github)});
  panel.append(linkList(navLinks));
  const toolbar = element('div','','toolbar');
  const search = element('input');
  search.type = 'search';
  search.placeholder = 'Find an organization…';
  search.setAttribute('aria-label','Find an organization');
  const totalLabel = element('span','','meta');
  toolbar.append(search,totalLabel);
  const body = element('div');
  panel.append(toolbar,body);
  const matchesQuery = (query,parts) => !query || parts.filter(Boolean).join(' ').toLowerCase().includes(query);
  function renderPrograms() {
    const query = search.value.trim().toLowerCase();
    let totalAll = 0;
    let totalVisible = 0;
    const boxes = [];
    for (const [index,program] of programs.entries()) {
      const rows = local.organizations.filter(row => row.program === program);
      const featured = featuredOrganizations.filter(org=>org.program===program);
      const curated = programOrganizations.filter(org=>org.program===program);
      const totalCount = featured.length + curated.length + rows.length;
      totalAll += totalCount;
      const visibleFeatured = featured.filter(org=>matchesQuery(query,[org.name,org.fullName,org.project,org.contributor,...(org.repositories??[]),program]));
      const visibleCurated = curated.filter(org=>matchesQuery(query,[org.name,...org.repositories,org.notes,org.profileLabel,program]));
      const visibleRows = rows.filter(row=>matchesQuery(query,[program,...row.values]));
      const visibleCount = visibleFeatured.length + visibleCurated.length + visibleRows.length;
      totalVisible += visibleCount;
      const subtitle = query ? visibleCount + ' of ' + totalCount + ' matching' : totalCount + (totalCount === 1 ? ' entry' : ' entries');
      const box = note(program,subtitle,true);
      box.id = 'program-' + index;
      box.open = query ? visibleCount > 0 : (box.id === openId || (!openId && (featured.length > 0 || curated.length > 0)));
      if (program === 'Summer of Bitcoin') box.append(link('Organization, project and repository history',sobRoute));
      box.append(table(organizationHeaders,[
        ...visibleFeatured.map(org=>organizationRow(org,index)),
        ...visibleCurated.map(curatedOrganizationRow),
        ...visibleRows.map(row=>row.values)
      ],query ? 'No matching organizations.' : 'No organizations added.'));
      addForm(box,'Add organizations in plain text','Organization | Repository | Maintainers | Members | Profile | Contact details | Notes',lines => {
        const parsed = lines.map(line => line.split('|').map(value => value.trim()));
        if (!parsed.length || parsed.some(values => !values[0] || values.length > organizationHeaders.length)) return 'Enter an organization name and up to seven columns per line.';
        local.organizations.push(...parsed.map(values => ({program,values:organizationHeaders.map((_,index) => values[index] ?? '')})));
      });
      boxes.push(box);
    }
    totalLabel.textContent = query ? totalVisible + ' of ' + totalAll + ' organizations' : totalAll + ' organizations';
    body.replaceChildren(...boxes);
  }
  search.addEventListener('input',renderPrograms);
  renderPrograms();
}
function showBug() {
  const panel = $('content');
  panel.append(sectionHead('Bug bounty'),table(['Company','Program','Deadline','Source'],[[brandLabel(juspay.title,juspay.logo),juspay.type,'—',link('Official policy',juspay.url)]]));
}
function showTwitterLinkedin() {
  const panel = $('content');
  if (message) panel.append(element('p',message,'form-alert'));
  const allRows = [
    ...twitterLinkedinPrograms,
    ...local.twitterLinkedin.map((item,idx) => ({...item,order:twitterLinkedinPrograms.length + idx + 1,custom:true}))
  ];
  const categories = [...new Set(allRows.map(row => row.category))];
  const filters = element('div','','toolbar');
  const search = element('input');
  search.type = 'search';
  search.placeholder = 'Find a program or note…';
  search.setAttribute('aria-label','Find a Twitter or LinkedIn program');
  const category = document.createElement('select');
  category.setAttribute('aria-label','Filter by category');
  for (const [value,label] of [['all','All categories'],...categories.map(name => [name,name])]) {
    const option = element('option',label);
    option.value = value;
    category.append(option);
  }
  const count = element('span','','meta');
  filters.append(search,category,count);
  const body = element('div');
  function visible() {
    const query = search.value.toLowerCase().trim();
    return allRows.filter(row =>
      (category.value === 'all' || row.category === category.value) &&
      [row.title,row.category,row.notes,row.url].filter(Boolean).join(' ').toLowerCase().includes(query)
    );
  }
  function renderRows() {
    const rows = visible();
    count.textContent = rows.length + ' of ' + allRows.length + ' items';
    body.replaceChildren(table(['#','Program / item','Category','Status','Link','Notes'],rows.map(row => [
      String(row.order),
      row.title,
      row.category,
      element('span',row.status === 'review' ? 'Verify' : row.custom ? 'Local' : 'Listed','pill ' + (row.status === 'review' ? 'review' : '')),
      row.url ? link(row.urlLabel ?? linkLabel(row.url),row.url) : '—',
      row.notes || '—'
    ]),'No items match these filters.'));
  }
  search.addEventListener('input',renderRows);
  category.addEventListener('change',renderRows);
  renderRows();
  panel.append(
    sectionHead('Twitter / LinkedIn programs',button('Download CSV',() => csv('dayboard-twitter-linkedin-programs.csv',[
      ['#','Program / item','Category','Status','Link','Notes'],
      ...visible().map(row => [row.order,row.title,row.category,row.status === 'review' ? 'Verify' : row.custom ? 'Local' : 'Listed',row.url ?? '',row.notes ?? ''])
    ]))),
    element('p','Curated programs, hackathons, fellowships, and links from Twitter and LinkedIn. Add extra entries below in plain text (saved in this browser).'),
    filters,
    body
  );
  addForm(panel,'Add programs in plain text','Program or item | Category | https://... | Notes',lines => {
    const parsed = lines.map(line => line.split('|').map(value => value.trim()));
    if (!parsed.length || parsed.some(parts => !parts[0] || parts.length > 4 || (parts[2] && !/^https?:\/\//.test(parts[2])))) {
      return 'Enter a title and up to four columns (Title | Category | https://link | Notes).';
    }
    local.twitterLinkedin.push(...parsed.map(([title,cat = 'Open source',url = '',notes = '']) => ({
      title,category:cat || 'Open source',status:'listed',...(url ? {url,urlLabel:linkLabel(url)} : {}),notes
    })));
  },() => render('twitter-linkedin'));
}
function showStudy(openId) {
  const panel = $('content');
  panel.append(sectionHead('DSA & college academics'),element('p','Add a topic or assignment with an optional due date. Dated entries are ordered earliest first.'));
  if (message) panel.append(element('p',message,'form-alert'));
  const tracks = ['DSA preparation','College academics'];
  for (const [index,track] of tracks.entries()) {
    const box = note(track,'',true);
    box.id = 'study-' + index;
    box.open = !openId || openId === box.id;
    const rows = local.study.filter(row => row.track === track).sort((a,b) => (a.date || '9999').localeCompare(b.date || '9999'));
    box.append(table(['Topic or task','Due date','Notes'],rows.map(row => [row.title,row.date || '—',row.notes])));
    addForm(box,'Add study notes in plain text','Topic or assignment | YYYY-MM-DD | Notes',lines => {
      const parsed = lines.map(line => line.split('|').map(value => value.trim()));
      const valid = date => /^\d{4}-\d{2}-\d{2}$/.test(date) && !isNaN(Date.parse(date)) && new Date(date).toISOString().slice(0,10) === date;
      if (!parsed.length || parsed.some(([name,date,...rest]) => !name || (date && !valid(date)) || rest.length > 1)) return 'Use one task per line. A due date, if entered, must be YYYY-MM-DD.';
      local.study.push(...parsed.map(([title,date='',notes='']) => ({track,title,date,notes})));
    });
    panel.append(box);
  }
}
const views = {'hackathons':showHackathons,'open-source':showOpen,'bug-bounty':showBug,'study':showStudy,'twitter-linkedin':showTwitterLinkedin};
function render(section,openId,organizationId) {
  active = Object.hasOwn(views,section) ? section : 'hackathons';
  $('content').replaceChildren();
  views[active](openId,organizationId);
  for (const item of document.querySelectorAll('[data-section]')) {
    if (item.dataset.section === active) item.setAttribute('aria-current','true');
    else item.removeAttribute('aria-current');
  }
}
for (const [id,name,caption,icon] of sections) {
  const tile = link('','#' + id);
  tile.className = 'topic';
  tile.dataset.section = id;
  const mark = element('span',icon,'tile-icon');
  mark.setAttribute('aria-hidden','true');
  tile.append(mark,element('strong',name),element('small',caption));
  $('topics').append(tile);
}
function route() {
  const [section,detail,organizationId] = location.hash.slice(1).split('/');
  render(section,detail,organizationId);
}
window.addEventListener('hashchange',()=>{
  route();
  const [section,detail,organization,trackerPage] = location.hash.slice(1).split('/');
  const trackerRoute = section==='open-source' && organization==='history';
  if (!detail || (section==='open-source' && !trackerPage) || (trackerRoute && !$('content').querySelector('.event-expansion'))) {
    requestAnimationFrame(()=>$('content').scrollIntoView({block:'start'}));
  }
});
const first = events.find(row => row.rank === 1);
$('next-name').textContent = first?.title ?? 'No upcoming deadline';
$('next-date').textContent = first ? displayDate(nextAction(first)) : '';
$('export-json').addEventListener('click',() => download('dayboard-opportunities.json','application/json',JSON.stringify({hackathons:events.map(event=>({...event,details:eventDetails[event.id]})),programs,twitterLinkedinPrograms,organizations:featuredOrganizations,programOrganizations,selectionResearch:aossieResearch,summerOfBitcoin:sobData,bugBounty:[juspay],browserWorkspace:local},null,2)));

const github = $('github');
const githubForm = $('github-form');
$('github-open').addEventListener('click',() => {
  githubForm.elements.username.value = local.github;
  github.showModal();
});
$('github-cancel').addEventListener('click',() => github.close());
githubForm.addEventListener('submit',event => {
  event.preventDefault();
  local.github = githubForm.elements.username.value.trim();
  store();
  github.close();
  render(active);
});
route();

mountGlobe($('region-globe'));
