import {eventRows, nextAction, displayDate, formatCountdown, isValidIsoDate, programs, juspay, twitterLinkedinPrograms, nicheProPrograms, proReadinessChecklist, programBriefs, bugBountyStrategies, studyStrategies, researchCollaborations} from './opportunities.js';
import {atlasTracks, atlasOpportunities} from './opportunity-atlas.js';
import {featuredOrganizations, programOrganizations} from './organizations.js';
import {mountGlobe} from './globe.js';
import {mountMap} from './map.js';
import {eventDetails} from './event-details.js';
import {aossieResearch,cohortTiers} from './selection-research.js';
import {sobData} from './sob-data.js';
import {renderSob,sobRoute} from './sob-tracker.js';
import {readState,writeState} from './storage.js';
import {mountClock,startAgent,showAgent,showRepos,showAccounts,showSocial,showResearch,tickCountdowns,preciseCountdown} from './command-center.js';

const sections = [
  ['radar','Catch-up radar','Urgent & today','⚡'],
  ['hackathons','Hackathons','Deadline queue','◷'],
  ['open-source','Open source contributions','Programs & organizations','◇'],
  ['bug-bounty','Bug bounty','Disclosure programs','◈'],
  ['study','DSA & college academics','Study notes & due dates','▤'],
  ['twitter-linkedin','Twitter / LinkedIn programs','Social feed shortlist','✦'],
  ['niche-pro','Niche & pro programs','Grants, fellowships & playbooks','★'],
  ['atlas','Opportunity atlas',atlasTracks.length + ' opportunity tracks','✧'],
  ['map','Node map','Interactive dependency graph','❖'],
  ['agent','Proactive agent','Today’s action queue','◎'],
  ['repos','Repos ↔ hackathons','What is started, what is not','⌥'],
  ['accounts','Accounts & Google','Inboxes, registrations, platforms','✉'],
  ['social','Social posting','X, LinkedIn, Instagram, TikTok','✎'],
  ['research','Research papers','Drafts, venues, deadlines','✍']
];
const $ = id => document.getElementById(id);
const storageKey = 'dayboard-opportunities-local-v1';
const defaultLocal = () => ({
  organizations:[],study:[],github:'',researchChecks:[],researchIndex:[],researchActions:[],
  twitterLinkedin:[],twitterLinkedinStatus:{},customHackathons:[],hackathonProgress:{},
  orgStatus:{},bugBounties:[],bugStatus:{},focusIds:[],nichePro:[],nicheStatus:{},proChecks:[],
  atlasCustom:[],atlasStatus:{},collabStatus:{},collabDetails:{}
});
let local = defaultLocal();
function loadLocal() {
  const base = defaultLocal();
  local = base;
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
    if (!parsed || typeof parsed !== 'object') return;
    for (const [key,defVal] of Object.entries(base)) {
      const val = parsed[key];
      if (Array.isArray(defVal)) local[key] = Array.isArray(val) ? val : defVal;
      else if (typeof defVal === 'object') local[key] = val && typeof val === 'object' && !Array.isArray(val) ? val : defVal;
      else if (typeof defVal === 'string') local[key] = typeof val === 'string' ? val : defVal;
    }
  }
  catch { /* The public dashboard still works when local storage is unavailable. */ }
}
loadLocal();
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
function mapTaskExists(sourceId) {
  try {
    const state = readState();
    return state.tasks.some(t => t?.sourceUid === sourceId);
  } catch { return false; }
}
function pushItemToMap({sourceId,title,parentId,due = '',note = ''}) {
  try {
    const state = readState();
    if (!state.tasks.some(t => t?.sourceUid === sourceId)) {
      const id = 'map-task-' + crypto.randomUUID();
      const targetParent = state.groups.some(g => g.id === parentId) ? parentId : 'atlas';
      state.tasks.push({id,sourceUid:sourceId,title:'Action: ' + title,project:'Opportunity atlas',due,done:false,note});
      state.parents[id] = targetParent;
      writeState(state);
    }
    return true;
  } catch {
    return false;
  }
}
function createMapButton({sourceId,title,parentId,due = '',note = '',onMapped}) {
  const mapped = mapTaskExists(sourceId);
  const btn = button(mapped ? '✓ Mapped' : '◈ + Map',() => {
    if (mapped) { location.hash = '#map'; return; }
    pushItemToMap({sourceId,title,parentId,due,note});
    onMapped?.();
  });
  btn.className = 'map-push-btn';
  if (mapped) btn.dataset.mapped = 'true';
  return btn;
}
function mapParentForUid(uid) {
  if (uid.startsWith('hack:')) return uid.slice(5);
  if (uid.startsWith('social:')) return uid.slice(7).startsWith('builtin-') ? 'social-' + uid.slice(15) : uid.slice(7);
  if (uid.startsWith('niche:')) return 'niche-' + uid.slice(6);
  if (uid.startsWith('atlas:')) return 'atlas-' + uid.slice(6);
  if (uid.startsWith('collab:')) return uid.slice(7);
  return 'study';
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
  updateOverview();
}
function autoLink(value) {
  const text = String(value ?? '').trim();
  if (!text) return '—';
  if (/^https?:\/\/\S+$/i.test(text)) return link(linkLabel(text),text);
  const parts = text.split(/\s+/).filter(Boolean);
  if (parts.length > 1 && parts.every(part => /^https?:\/\//i.test(part))) {
    return linkList(parts.map(url => ({label:linkLabel(url),url})));
  }
  return text;
}
function statusSelect(label,options,current,onChange) {
  const select = document.createElement('select');
  select.className = 'inline-select';
  select.setAttribute('aria-label',label);
  for (const [value,text] of options) {
    const option = element('option',text);
    option.value = value;
    select.append(option);
  }
  select.value = options.some(([value]) => value === current) ? current : options[0][0];
  select.addEventListener('change',() => {
    onChange(select.value);
    store();
  });
  return select;
}
function removeButton(label,onRemove) {
  const btn = button('Remove',() => {
    onRemove();
    store();
  });
  btn.className = 'danger-quiet';
  btn.setAttribute('aria-label',label);
  return btn;
}
function evidenceToggle(id,title,isOpen,onToggle) {
  const btn = button(title,onToggle);
  btn.className = 'event-toggle';
  btn.id = id;
  btn.setAttribute('aria-expanded',String(isOpen));
  const arrow = element('span',isOpen ? '▾' : '▸');
  arrow.setAttribute('aria-hidden','true');
  btn.prepend(arrow);
  return btn;
}
function buildEvidenceDrawer(id,title,facts,sources,verified = true,checked = '') {
  const drawer = element('section','','event-drawer');
  drawer.id = id;
  drawer.setAttribute('aria-label',title + ' evidence');
  const head = element('div','','panel-head');
  const badge = element('span',verified === false ? 'Local / unverified note' : ('Verified source' + (checked ? ' · ' + checked : '')),'pill ' + (verified === false ? 'review' : 'verified'));
  head.append(element('h3',title),badge);
  drawer.append(head);
  const grid = element('div','','evidence-grid');
  for (const [label,val] of facts) {
    if (!val) continue;
    const card = element('div','','evidence-card');
    card.append(element('span',label),element('strong',val));
    grid.append(card);
  }
  if (grid.children.length) drawer.append(grid);
  if (sources?.length) {
    drawer.append(element('h4','Primary sources'),linkList(sources));
  } else {
    drawer.append(element('p','No external primary source URL recorded for this entry.'));
  }
  return drawer;
}
function injectDrawerRow(grid,toggleId,colSpan,drawer) {
  const toggle = grid.querySelector('#' + CSS.escape(toggleId));
  if (!toggle) return;
  const drawerRow = element('tr','','event-expansion');
  const cell = element('td');
  cell.colSpan = colSpan;
  cell.append(drawer);
  drawerRow.append(cell);
  toggle.setAttribute('aria-controls',drawer.id);
  toggle.closest('tr')?.after(drawerRow);
}
let cardMode = true;
function viewSwitch(onToggle) {
  const wrap = element('div','','view-switch');
  const cardsBtn = button('Cards',() => { if (!cardMode) { cardMode = true; onToggle(); } });
  const tableBtn = button('Table',() => { if (cardMode) { cardMode = false; onToggle(); } });
  cardsBtn.setAttribute('aria-pressed',String(cardMode));
  tableBtn.setAttribute('aria-pressed',String(!cardMode));
  wrap.append(cardsBtn,tableBtn);
  return wrap;
}
function renderOppCards(entries,emptyText = 'Nothing matches these filters.') {
  if (!entries.length) return element('p',emptyText);
  const grid = element('div','','opp-grid');
  for (const cardData of entries) {
    const card = element('article','','opp-card');
    const top = element('div','','opp-card-top');
    const badges = element('div','','opp-card-badges');
    for (const [label,cls] of cardData.badges ?? []) badges.append(element('span',label,'pill ' + (cls ?? '')));
    top.append(badges);
    if (cardData.pin) top.append(cardData.pin);
    card.append(top);

    const h = element('h3','','opp-card-title');
    if (cardData.jump) h.append(link(cardData.title,cardData.jump));
    else h.textContent = cardData.title;
    card.append(h);

    if (cardData.subtitle) card.append(element('p',cardData.subtitle,'opp-card-sub'));
    if (cardData.reward) card.append(element('div',cardData.reward,'opp-card-reward'));
    if (cardData.deadlineText) card.append(element('div',cardData.deadlineText,'opp-card-deadline'));

    const foot = element('div','','opp-card-foot');
    const leftActs = element('div','','row-actions');
    if (cardData.statusControl) leftActs.append(cardData.statusControl);
    if (cardData.onToggleDrawer) {
      const evBtn = button(cardData.drawerOpen ? 'Evidence ▾' : 'Evidence ▸',cardData.onToggleDrawer);
      evBtn.setAttribute('aria-expanded',String(Boolean(cardData.drawerOpen)));
      leftActs.append(evBtn);
    }
    const rightActs = element('div','','row-actions');
    if (cardData.mapBtn) rightActs.append(cardData.mapBtn);
    if (cardData.primaryUrl) rightActs.append(link('Open ↗',cardData.primaryUrl));
    if (cardData.removeBtn) rightActs.append(cardData.removeBtn);
    foot.append(leftActs,rightActs);
    card.append(foot);

    if (cardData.drawerOpen && cardData.drawerNode) {
      const wrap = element('div','','opp-card-drawer');
      wrap.append(cardData.drawerNode);
      card.append(wrap);
    }
    grid.append(card);
  }
  return grid;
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

const getEvents = (now = Date.now()) => eventRows(now,local.customHackathons);
const getEventDetails = event => eventDetails[event.id] ?? {
  pool:event.pool || 'Not specified',tracks:event.tracks ?? [],awards:event.awards ?? [],schedule:event.schedule ?? [],links:event.links ?? []
};
const searchAliases = {
  neo4j:'Related to Neo4j',qnx:'QNX Buildathon',hetic:'Agents for Founders Challenge',arbiter:'ArbiterX V1',
  codegeist:'CodeGist Atlassian',slay:'SlayX',twilio:'Twilio YC Hackathon',aicd:'ACD Global Hackathon',
  hackz:'Hack KZ Anna University Unstop',aadhaar:'IDathon UIDAI',contextcon:'Context Con HackerEarth'
};
const eventGroup = event => event.custom ? 'custom' : event.platform === 'Devpost' ? 'devpost' : event.platform === 'HackCulture' ? 'hackculture' : 'college';

function eventDrawer(event) {
  const evidence = getEventDetails(event);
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
  drawer.append(columns);
  if (evidence.strategy || evidence.checklist?.length) {
    const stratBox = element('div','','program-brief');
    stratBox.append(element('h4','Winning strategy & execution'));
    if (evidence.strategy) stratBox.append(element('p',evidence.strategy));
    if (evidence.checklist?.length) {
      const list = element('ul','','project-topics');
      for (const step of evidence.checklist) list.append(element('li',step));
      stratBox.append(list);
    }
    drawer.append(stratBox);
  }
  drawer.append(linkList([
    ...(event.source ? [{label:event.platform === 'Devpost' ? 'Open Devpost event' : 'Open event listing',url:event.source}] : []),
    ...evidence.links
  ]));
  return drawer;
}

function showHackathons(openEvent) {
  const panel = $('content');
  if (message) panel.append(element('p',message,'form-alert'));
  const allEvents = getEvents();
  const groupCounts = {devpost:0,hackculture:0,college:0,custom:0};
  for (const row of allEvents) groupCounts[eventGroup(row)]++;
  const intro = element('p',
    'All ' + allEvents.length + ' listed · ' + groupCounts.devpost + ' Devpost · ' + groupCounts.hackculture + ' HackCulture · ' +
    groupCounts.college + ' college & other' + (groupCounts.custom ? ' · ' + groupCounts.custom + ' custom' : '') + '. Expand any row for schedules, prizes and tracks.'
  );
  const explanation = element('p','The queue dynamically ranks confirmed cutoffs in India time and lets you track progress or add custom hackathons in this browser.');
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
  const sourceChoices = [
    ['all','All sources (' + allEvents.length + ')'],
    ['devpost','Devpost (' + groupCounts.devpost + ')'],
    ['hackculture','HackCulture (' + groupCounts.hackculture + ')'],
    ['college','College email and other (' + groupCounts.college + ')'],
    ...(groupCounts.custom ? [['custom','Custom (' + groupCounts.custom + ')']] : [])
  ];
  for (const [value,label] of sourceChoices) {
    const option = element('option',label);
    option.value = value;
    group.append(option);
  }
  let selected = allEvents.some(row=>row.id===openEvent) ? openEvent : null;
  const count = element('span','','meta');
  const devpost = link('Browse Devpost','https://devpost.com/hackathons');
  devpost.className = 'brand-label';
  devpost.prepend(image('./assets/devpost.svg'));
  filters.append(search,select,group,count,devpost);
  const body = element('div');
  function visible() {
    const query = search.value.toLowerCase().trim();
    return allEvents.filter(row => (select.value === 'all' || select.value === row.status) && (group.value === 'all' || group.value === eventGroup(row)) &&
      [row.title,row.platform,row.note,local.hackathonProgress[row.id],searchAliases[row.id]].filter(Boolean).join(' ').toLowerCase().includes(query));
  }
  function renderRows() {
    const rows = visible();
    count.textContent = rows.length + ' of ' + allEvents.length + ' events';
    const grid = table(['Priority','Hackathon','Next cutoff (IST)','Submission (IST)','Status','Progress','Source'],rows.map(row => {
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
      if (row.action) {
        const sub = row.apply ? 'Registration / application' : row.review ? 'Reported date' : 'Submission';
        const left = row.status === 'upcoming' ? formatCountdown(row.action) : '';
        cutoff.append(element('span',left ? sub + ' · ' + left : sub,'meta'));
      }
      const progress = statusSelect('Progress for ' + row.title,[
        ['not-started','Not started'],['registered','Registered'],['submitted','Submitted'],['skipped','Skipped']
      ],local.hackathonProgress[row.id] ?? 'not-started',value => {
        local.hackathonProgress[row.id] = value;
      });
      const actions = element('div','','row-actions');
      actions.append(row.source ? link(row.sourceLabel ?? 'Event page',row.source) : document.createTextNode('—'));
      if (row.custom) {
        actions.append(removeButton('Remove ' + row.title,() => {
          local.customHackathons = local.customHackathons.filter(item => item.id !== row.id);
          delete local.hackathonProgress[row.id];
          local.focusIds = local.focusIds.filter(id => id !== 'hack:' + row.id);
          render('hackathons');
        }));
      }
      return [row.rank ?? '—',title,cutoff,element('span',displayDate(row.submit),'deadline'),
        element('span',row.status === 'upcoming' ? 'Upcoming' : row.status === 'closed' ? 'Closed' : 'Verify','pill ' + row.status),
        progress,actions];
    }), 'No events match these filters.');
    if (selected) {
      const event = rows.find(row=>row.id===selected);
      if (event) {
        const drawerRow = element('tr','','event-expansion');
        const cell = element('td');
        cell.colSpan = 7;
        cell.append(eventDrawer(event));
        drawerRow.append(cell);
        const toggle = grid.querySelector('#event-toggle-' + CSS.escape(selected));
        if (toggle) {
          toggle.setAttribute('aria-controls','event-detail-' + selected);
          toggle.closest('tr')?.after(drawerRow);
        }
      }
    }
    body.replaceChildren(grid);
  }
  search.addEventListener('input',renderRows);
  select.addEventListener('change',renderRows);
  group.addEventListener('change',renderRows);
  renderRows();
  panel.append(sectionHead('Hackathons',button('Download CSV',() => csv('dayboard-hackathons.csv',[
    ['Priority','Hackathon','Platform','Next cutoff (IST)','Submission (IST)','Status','Progress','Prize pool','Tracks','Awards','Schedule','Notes','Source'],
    ...visible().map(row => {
      const details = getEventDetails(row);
      return [row.rank,row.title,row.platform,displayDate(row.action),displayDate(row.submit),row.status,local.hackathonProgress[row.id] ?? 'not-started',details.pool,
        details.tracks.join(' | '),details.awards.map(pair=>pair.join(': ')).join(' | '),details.schedule.map(pair=>pair.join(': ')).join(' | '),row.note,row.source];
    })
  ]))),intro,explanation,filters,body);
  addForm(panel,'Add hackathons in plain text','Title | Platform | YYYY-MM-DD | https://... | Notes',lines => {
    const parsed = lines.map(line => line.split('|').map(value => value.trim()));
    if (!parsed.length || parsed.some(parts => !parts[0] || parts.length > 5 || !isValidIsoDate(parts[2] ?? '') || (parts[3] && !/^https?:\/\//.test(parts[3])))) {
      return 'Use: Title | Platform | YYYY-MM-DD | https://link | Notes (date and URL optional).';
    }
    local.customHackathons.push(...parsed.map(([title,platform = 'Custom',submit = '',source = '',note = '']) => ({
      id:'custom-' + crypto.randomUUID(),title,platform:platform || 'Custom',source:source || undefined,
      submit:submit || undefined,review:!submit,note,custom:true
    })));
  },() => render('hackathons'));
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
    error.textContent = '';
    input.value = '';
    store();
    onSaved();
  });
  parent.append(form);
}
const organizationHeaders = ['Organization','Repository','Maintainers','Members','Profile','Contact details','Status','Notes'];
const orgStatusOptions = [['watching','Watching'],['applied','Applied'],['contributing','Contributing'],['done','Done']];
const linkLabel = url => url.replace(/^https?:\/\/(?:www\.)?/,'').replace(/\/$/,'');
function organizationHref(programIndex,org) {
  return '#open-source/program-' + programIndex + '/' + org.id;
}
function orgStatusControl(key,name) {
  return statusSelect('Status for ' + name,orgStatusOptions,local.orgStatus[key] ?? 'watching',value => {
    local.orgStatus[key] = value;
  });
}
function organizationRow(org,programIndex) {
  const anchor = link('',organizationHref(programIndex,org));
  anchor.append(brandLabel(org.name,org.logo));
  const repositories = org.repositories ? linkList(org.repositories.map(url=>({label:linkLabel(url),url}))) : link(org.project,org.resources[0].url);
  return [anchor,repositories,org.mentors.length + ' mentors',
    org.contributor,link('GSoC ' + org.year,org.resources[3].url),link('Official Discord',org.community[0].url),
    orgStatusControl(org.program + ':' + org.id,org.name),org.project];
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
    orgStatusControl(org.program + ':' + org.id,org.name),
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
  const actionRows = [
    ...research.actions,
    ...local.researchActions.map(row => [
      row[0],row[1],row[2],
      (() => {
        const wrap = element('div','','row-actions');
        wrap.append(
          statusSelect('Action status for ' + row[0],[['Pending','Pending'],['In progress','In progress'],['Done','Done']],row[3] || 'Pending',value => { row[3] = value; }),
          removeButton('Remove action ' + row[0],() => {
            const idx = local.researchActions.indexOf(row);
            if (idx >= 0) local.researchActions.splice(idx,1);
            showResearchAgain('selection-actions');
          })
        );
        return wrap;
      })()
    ])
  ];
  researchTable(actions,'Personal action tracker',['Project','Skill gap / area','Next action','Status'],actionRows,[...research.actions,...local.researchActions]);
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
      const visibleRows = rows.filter(row=>Array.isArray(row?.values) && matchesQuery(query,[program,...row.values]));
      const visibleCount = visibleFeatured.length + visibleCurated.length + visibleRows.length;
      totalVisible += visibleCount;
      const subtitle = query ? visibleCount + ' of ' + totalCount + ' matching' : totalCount + (totalCount === 1 ? ' entry' : ' entries');
      const box = note(program,subtitle,true);
      box.id = 'program-' + index;
      box.open = query ? visibleCount > 0 : (box.id === openId || (!openId && (featured.length > 0 || curated.length > 0 || rows.length > 0)));
      if (program === 'Summer of Bitcoin') box.append(link('Organization, project and repository history',sobRoute));
      const brief = programBriefs[program];
      if (brief) {
        const card = element('div','','program-brief');
        card.append(
          element('p',brief.summary),
          element('p','Schedule: ' + brief.schedule,'meta'),
          element('p','Eligibility: ' + brief.eligibility,'meta'),
          ...(brief.strategy ? [element('p','Winning strategy: ' + brief.strategy)] : []),
          linkList(brief.links)
        );
        box.append(card);
      }
      box.append(table(organizationHeaders,[
        ...visibleFeatured.map(org=>organizationRow(org,index)),
        ...visibleCurated.map(curatedOrganizationRow),
        ...visibleRows.map(row => {
          const cols = organizationHeaders.slice(0,-2).map((_,colIdx) => colIdx === 0 ? (row.values[0] || '—') : autoLink(row.values[colIdx]));
          const key = 'custom:' + program + ':' + row.values[0];
          const actions = element('div','','row-actions');
          actions.append(element('span',row.values[6] || '—'),removeButton('Remove ' + row.values[0],() => {
            const idx = local.organizations.indexOf(row);
            if (idx >= 0) local.organizations.splice(idx,1);
            delete local.orgStatus[key];
            render('open-source','program-' + index);
          }));
          return [...cols,orgStatusControl(key,row.values[0]),actions];
        })
      ],query ? 'No matching organizations.' : 'No organizations added.'));
      addForm(box,'Add organizations in plain text','Organization | Repository | Maintainers | Members | Profile | Contact details | Notes',lines => {
        const parsed = lines.map(line => line.split('|').map(value => value.trim()));
        if (!parsed.length || parsed.some(values => !values[0] || values.length > organizationHeaders.length - 1)) return 'Enter an organization name and up to seven columns per line.';
        local.organizations.push(...parsed.map(values => ({program,values:Array.from({length:7},(_,idx) => values[idx] ?? '')})));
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
  if (message) panel.append(element('p',message,'form-alert'));
  const entries = [
    {id:'juspay',title:juspay.title,type:juspay.type,deadline:'—',url:juspay.url,logo:juspay.logo,custom:false},
    ...local.bugBounties
  ];
  const search = element('input');
  search.type = 'search';
  search.placeholder = 'Find a disclosure program…';
  search.setAttribute('aria-label','Find a bug bounty program');
  const count = element('span','','meta');
  const toolbar = element('div','','toolbar');
  toolbar.append(search,count);
  const body = element('div');
  const visible = () => {
    const query = search.value.trim().toLowerCase();
    return entries.filter(item => [item.title,item.type,item.deadline,local.bugStatus[item.id]].filter(Boolean).join(' ').toLowerCase().includes(query));
  };
  const renderRows = () => {
    const rows = visible();
    count.textContent = rows.length + ' of ' + entries.length + (entries.length === 1 ? ' program' : ' programs');
    body.replaceChildren(table(['Company','Program','Deadline','Status','Source'],rows.map(item => {
      const actions = element('div','','row-actions');
      actions.append(item.url ? link(item.custom ? linkLabel(item.url) : 'Official policy',item.url) : document.createTextNode('—'));
      if (item.custom) {
        actions.append(removeButton('Remove ' + item.title,() => {
          local.bugBounties = local.bugBounties.filter(entry => entry.id !== item.id);
          delete local.bugStatus[item.id];
          render('bug-bounty');
        }));
      }
      return [
        item.logo ? brandLabel(item.title,item.logo) : item.title,
        item.type || 'Disclosure Program',
        item.deadline || '—',
        statusSelect('Status for ' + item.title,[['watching','Watching'],['hunting','Hunting'],['reported','Reported'],['paused','Paused']],local.bugStatus[item.id] ?? 'watching',value => {
          local.bugStatus[item.id] = value;
        }),
        actions
      ];
    }),'No bug bounty programs match your search.'));
  };
  search.addEventListener('input',renderRows);
  renderRows();
  const stratWrap = element('div','','evidence-grid');
  for (const item of bugBountyStrategies) {
    const box = element('div','','program-brief');
    box.append(element('h4',item.title),element('p',item.scope,'meta'),element('p','Strategy: ' + item.strategy));
    stratWrap.append(box);
  }
  panel.append(
    sectionHead('Bug bounty',button('Download CSV',() => csv('dayboard-bug-bounty.csv',[
      ['Company','Program','Deadline','Status','Source'],
      ...visible().map(item => [item.title,item.type,item.deadline || '—',local.bugStatus[item.id] ?? 'watching',item.url ?? ''])
    ]))),
    element('p','Track disclosure programs, update your hunting status, and apply scope-first vulnerability research strategies.'),
    stratWrap,
    toolbar,
    body
  );
  addForm(panel,'Add bug bounty programs in plain text','Company | Program type | Deadline | https://policy-url',lines => {
    const parsed = lines.map(line => line.split('|').map(value => value.trim()));
    if (!parsed.length || parsed.some(parts => !parts[0] || parts.length > 4 || (parts[3] && !/^https?:\/\//.test(parts[3])))) {
      return 'Use: Company | Program type | Deadline | https://policy-url.';
    }
    local.bugBounties.push(...parsed.map(([title,type = 'Vulnerability Disclosure Program',deadline = '—',url = '']) => ({
      id:'bug-' + crypto.randomUUID(),title,type:type || 'Vulnerability Disclosure Program',deadline:deadline || '—',url,custom:true
    })));
  },() => render('bug-bounty'));
}
function showTwitterLinkedin() {
  const panel = $('content');
  if (message) panel.append(element('p',message,'form-alert'));
  const statusLabels = {listed:'Listed',review:'Verify',progress:'In progress',done:'Done'};
  const socialKey = (item,idx) => item.id ?? ('custom-' + idx);
  const allRows = [
    ...twitterLinkedinPrograms.map(item => ({...item,key:'builtin-' + item.order})),
    ...local.twitterLinkedin.map((item,idx) => ({...item,order:twitterLinkedinPrograms.length + idx + 1,key:socialKey(item,idx),custom:true}))
  ].map(item => ({...item,effectiveStatus:local.twitterLinkedinStatus[item.key] ?? item.status ?? 'listed'}));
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
  const statusFilter = document.createElement('select');
  statusFilter.setAttribute('aria-label','Filter by status');
  for (const [value,label] of [['all','All statuses'],...Object.entries(statusLabels)]) {
    const option = element('option',label);
    option.value = value;
    statusFilter.append(option);
  }
  const count = element('span','','meta');
  filters.append(search,category,statusFilter,count);
  const body = element('div');
  let selectedKey = null;
  function visible() {
    const query = search.value.toLowerCase().trim();
    return allRows.filter(row =>
      (category.value === 'all' || row.category === category.value) &&
      (statusFilter.value === 'all' || row.effectiveStatus === statusFilter.value) &&
      [row.title,row.category,row.notes,row.url,statusLabels[row.effectiveStatus]].filter(Boolean).join(' ').toLowerCase().includes(query)
    );
  }
  function renderRows() {
    const rows = visible();
    count.textContent = rows.length + ' of ' + allRows.length + ' items';
    if (cardMode) {
      body.replaceChildren(renderOppCards(rows.map(row => {
        const drawerOpen = selectedKey === row.key;
        const statusCell = statusSelect('Status for ' + row.title,Object.entries(statusLabels),row.effectiveStatus,value => {
          row.effectiveStatus = value;
          local.twitterLinkedinStatus[row.key] = value;
        });
        const removeBtn = row.custom ? removeButton('Remove ' + row.title,() => {
          const idx = local.twitterLinkedin.findIndex((item,i) => socialKey(item,i) === row.key);
          if (idx >= 0) local.twitterLinkedin.splice(idx,1);
          delete local.twitterLinkedinStatus[row.key];
          local.focusIds = local.focusIds.filter(id => id !== 'social:' + row.key);
          render('twitter-linkedin');
        }) : null;
        const left = row.deadline ? formatCountdown(row.deadline) : '';
        return {
          title:row.title,
          badges:[[row.category,''],[row.verified === false ? 'Local note' : 'Verified',row.verified === false ? 'review' : 'verified']],
          mapBtn:createMapButton({
            sourceId:'social:' + row.key,
            title:row.title,
            parentId:row.custom ? row.key : 'social-' + row.order,
            due:row.deadline || '',
            note:[row.notes,row.strategy].filter(Boolean).join(' — '),
            onMapped:() => renderRows()
          }),
          subtitle:row.notes || '',
          reward:row.strategy ? 'Strategy: ' + row.strategy : '',
          deadlineText:row.deadline ? displayDate(row.deadline) + (left ? ' · ' + left : '') : 'Rolling / check portal',
          statusControl:statusCell,
          primaryUrl:row.url || (row.sources?.[0]?.url ?? ''),
          removeBtn,
          drawerOpen,
          onToggleDrawer:() => { selectedKey = drawerOpen ? null : row.key; renderRows(); },
          drawerNode:drawerOpen ? buildEvidenceDrawer('social-detail-' + row.key,row.title,[['Category',row.category],['Timeline',row.deadline ? displayDate(row.deadline) : 'Rolling / check portal'],['Notes',row.notes],...(row.strategy ? [['Action strategy',row.strategy]] : [])],row.sources ?? (row.url ? [{label:row.urlLabel ?? linkLabel(row.url),url:row.url}] : []),row.verified !== false && !row.custom,row.checked) : null
        };
      }),'No items match these filters.'));
      return;
    }
    const grid = table(['#','Program / item','Category','Evidence','Status','Link'],rows.map(row => {
      const toggleId = 'social-toggle-' + row.key;
      const titleBox = element('div');
      titleBox.append(evidenceToggle(toggleId,row.title,selectedKey === row.key,() => {
        selectedKey = selectedKey === row.key ? null : row.key;
        renderRows();
        document.getElementById(toggleId)?.focus({preventScroll:true});
      }));
      if (row.notes) titleBox.append(element('span',row.notes,'meta'));
      if (row.strategy) titleBox.append(element('span','Strategy: ' + row.strategy,'meta'));
      const evPill = element('span',row.verified === false ? 'Local note' : 'Verified','pill ' + (row.verified === false ? 'review' : 'verified'));
      const statusCell = statusSelect('Status for ' + row.title,Object.entries(statusLabels),row.effectiveStatus,value => {
        row.effectiveStatus = value;
        local.twitterLinkedinStatus[row.key] = value;
      });
      const linkBox = element('div','','row-actions');
      linkBox.append(row.sources?.length ? linkList(row.sources.slice(0,2)) : row.url ? link(row.urlLabel ?? linkLabel(row.url),row.url) : document.createTextNode('—'));
      if (row.custom) {
        linkBox.append(removeButton('Remove ' + row.title,() => {
          const idx = local.twitterLinkedin.findIndex((item,i) => socialKey(item,i) === row.key);
          if (idx >= 0) local.twitterLinkedin.splice(idx,1);
          delete local.twitterLinkedinStatus[row.key];
          local.focusIds = local.focusIds.filter(id => id !== 'social:' + row.key);
          render('twitter-linkedin');
        }));
      }
      return [String(row.order),titleBox,row.category,evPill,statusCell,linkBox];
    }),'No items match these filters.');
    if (selectedKey) {
      const row = rows.find(r => r.key === selectedKey);
      if (row) {
        injectDrawerRow(grid,'social-toggle-' + selectedKey,6,buildEvidenceDrawer(
          'social-detail-' + selectedKey,
          row.title,
          [['Category',row.category],['Timeline',row.deadline ? displayDate(row.deadline) : 'Rolling / check portal'],['Notes',row.notes],...(row.strategy ? [['Action strategy',row.strategy]] : [])],
          row.sources ?? (row.url ? [{label:row.urlLabel ?? linkLabel(row.url),url:row.url}] : []),
          row.verified !== false && !row.custom,
          row.checked
        ));
      }
    }
    body.replaceChildren(grid);
  }
  search.addEventListener('input',renderRows);
  category.addEventListener('change',renderRows);
  statusFilter.addEventListener('change',renderRows);
  renderRows();
  const socialHeadActions = element('div','','panel-actions');
  socialHeadActions.append(viewSwitch(() => render('twitter-linkedin')),button('Download CSV',() => csv('dayboard-twitter-linkedin-programs.csv',[
    ['#','Program / item','Category','Status','Link','Notes','Strategy'],
    ...visible().map(row => [row.order,row.title,row.category,statusLabels[row.effectiveStatus] ?? 'Listed',row.url ?? '',row.notes ?? '',row.strategy ?? ''])
  ])));
  panel.append(
    sectionHead('Twitter / LinkedIn programs',socialHeadActions),
    element('p','Curated programs, hackathons, fellowships, and links from Twitter and LinkedIn. Update any item status or add extra entries below.'),
    filters,
    body
  );
  addForm(panel,'Add programs in plain text','Program or item | Category | https://... | Notes',lines => {
    const parsed = lines.map(line => line.split('|').map(value => value.trim()));
    if (!parsed.length || parsed.some(parts => !parts[0] || parts.length > 4 || (parts[2] && !/^https?:\/\//.test(parts[2])))) {
      return 'Enter a title and up to four columns (Title | Category | https://link | Notes).';
    }
    local.twitterLinkedin.push(...parsed.map(([title,cat = 'Open source',url = '',notes = '']) => ({
      id:'social-' + crypto.randomUUID(),title,category:cat || 'Open source',status:'listed',...(url ? {url,urlLabel:linkLabel(url)} : {}),notes
    })));
  },() => render('twitter-linkedin'));
}
function showStudy(openId) {
  const panel = $('content');
  panel.append(sectionHead('DSA & college academics',button('Download CSV',() => csv('dayboard-study.csv',[
    ['Track','Topic or task','Due date','Completed','Notes'],
    ...local.study.map(row => [row.track,row.title,row.date || '—',row.done ? 'Yes' : 'No',row.notes])
  ]))),element('p','Add a topic or assignment with an optional due date, mark tasks complete, and pair weekly study blocks with application strategies.'));
  if (message) panel.append(element('p',message,'form-alert'));
  const studyStratWrap = element('div','','evidence-grid');
  for (const item of studyStrategies) {
    const box = element('div','','program-brief');
    box.append(element('h4',item.title),element('p',item.cadence,'meta'),element('p','Strategy: ' + item.strategy));
    studyStratWrap.append(box);
  }
  panel.append(studyStratWrap);

  const collabStatusLabels = {planning:'Topic TBD / Planning',review:'Lit review',experiments:'Experiments',drafting:'Drafting',submitted:'Submitted / Published'};
  const namedCollabCount = researchCollaborations.filter(c => Boolean(local.collabDetails[c.id]?.paperTitle)).length;
  const openCollabCount = researchCollaborations.filter(c => (local.collabStatus[c.id] ?? c.status) !== 'submitted').length;
  const collabCards = researchCollaborations.map(collab => {
    const saved = local.collabDetails[collab.id] ?? {};
    const paperTitle = saved.paperTitle || collab.paperTitle;
    const venue = saved.venue || collab.venue;
    const deadline = saved.deadline || '';
    const url = saved.url || '';
    const notes = saved.notes || '';
    const status = local.collabStatus[collab.id] ?? collab.status;
    const uid = 'collab:' + collab.id;
    const pinned = local.focusIds.includes(uid);
    const pin = button(pinned ? '★' : '☆',() => {
      local.focusIds = pinned ? local.focusIds.filter(id => id !== uid) : [...local.focusIds,uid];
      store();
      render('study','research-collabs');
    });
    pin.className = 'pin-btn';
    pin.setAttribute('aria-pressed',String(pinned));
    pin.setAttribute('aria-label',(pinned ? 'Unpin ' : 'Pin ') + collab.title + ' to Focus');
    return {
      title:collab.title,
      badges:[['Research · ' + collab.country,''],[saved.paperTitle ? (status === 'submitted' ? 'Submitted' : 'Titled') : 'Draft / TBD',status === 'submitted' ? 'done' : saved.paperTitle ? 'verified' : 'review']],
      pin,
      mapBtn:createMapButton({
        sourceId:uid,
        title:collab.title,
        parentId:collab.id,
        due:deadline,
        note:paperTitle + ' — ' + collab.strategy,
        onMapped:() => render('study','research-collabs')
      }),
      subtitle:notes || collab.strategy,
      reward:'Paper: ' + paperTitle,
      deadlineText:deadline ? 'Target: ' + displayDate(deadline) + ' · ' + venue : venue,
      statusControl:statusSelect('Status for ' + collab.title,Object.entries(collabStatusLabels),status,val => {
        local.collabStatus[collab.id] = val;
      }),
      primaryUrl:url
    };
  });
  const collabBox = note('Research collaborations · France (Mathilde & Sophia)',`${namedCollabCount}/${researchCollaborations.length} titled · ${openCollabCount} active`,true);
  collabBox.id = 'research-collabs';
  collabBox.open = !openId || openId === 'research-collabs';
  collabBox.append(renderOppCards(collabCards));
  addForm(collabBox,'Update paper details in plain text','mathilde or sophia | Paper title | Venue (e.g. NeurIPS Workshop) | YYYY-MM-DD | https://overleaf-or-repo | Notes',lines => {
    const parsed = lines.map(line => line.split('|').map(v => v.trim()));
    for (const parts of parsed) {
      const who = (parts[0] ?? '').toLowerCase();
      const targetId = who.includes('mathilde') ? 'collab-mathilde' : who.includes('sophia') ? 'collab-sophia' : '';
      if (!targetId || !parts[1] || !isValidIsoDate(parts[3] ?? '') || (parts[4] && !/^https?:\/\//.test(parts[4]))) {
        return 'Use: Mathilde (or Sophia) | Paper title | Target venue | YYYY-MM-DD (optional) | https://link (optional) | Notes';
      }
      local.collabDetails[targetId] = {
        paperTitle:parts[1],
        venue:parts[2] || 'Target venue TBD',
        deadline:parts[3] || '',
        url:parts[4] || '',
        notes:parts[5] || ''
      };
    }
  },() => render('study','research-collabs'));
  panel.append(collabBox);
  const tracks = ['DSA preparation','College academics'];
  for (const [index,track] of tracks.entries()) {
    const rows = local.study.filter(row => row.track === track).sort((a,b) => Number(Boolean(a.done)) - Number(Boolean(b.done)) || (a.date || '9999').localeCompare(b.date || '9999'));
    const doneCount = rows.filter(row => row.done).length;
    const box = note(track,rows.length ? (rows.length - doneCount) + ' open · ' + doneCount + ' done' : '0 tasks',true);
    box.id = 'study-' + index;
    box.open = !openId || openId === box.id;
    box.append(table(['Done','Topic or task','Due date','Notes'],rows.map(row => {
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = Boolean(row.done);
      check.setAttribute('aria-label','Mark ' + row.title + ' complete');
      check.addEventListener('change',() => {
        row.done = check.checked;
        store();
        render('study',box.id);
      });
      const titleNode = element('span',row.title,row.done ? 'study-done' : '');
      const notesCell = element('div','','row-actions');
      notesCell.append(element('span',row.notes || '—'),removeButton('Remove ' + row.title,() => {
        const uid = row.id ?? ('study:' + row.track + ':' + row.title + ':' + row.date);
        const idx = local.study.indexOf(row);
        if (idx >= 0) local.study.splice(idx,1);
        local.focusIds = local.focusIds.filter(id => id !== uid);
        render('study',box.id);
      }));
      return [check,titleNode,row.date || '—',notesCell];
    }),'No study tasks yet. Add one below.'));
    addForm(box,'Add study notes in plain text','Topic or assignment | YYYY-MM-DD | Notes',lines => {
      const parsed = lines.map(line => line.split('|').map(value => value.trim()));
      if (!parsed.length || parsed.some(([name,date='',...rest]) => !name || !isValidIsoDate(date) || rest.length > 1)) return 'Use one task per line. A due date, if entered, must be YYYY-MM-DD.';
      local.study.push(...parsed.map(([title,date='',notes='']) => ({id:'study-' + crypto.randomUUID(),track,title,date,notes,done:false})));
    });
    panel.append(box);
  }
}
function radarTimestamp(value) {
  if (!value) return Infinity;
  const ts = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? value + 'T23:59:59+05:30' : value).valueOf();
  return Number.isFinite(ts) ? ts : Infinity;
}
function collectRadarItems(now = Date.now()) {
  const items = [];
  const dayMs = 86400000;
  const bucketFor = (ts,done,needsVerify) => {
    if (done) return 'done';
    if (needsVerify && !Number.isFinite(ts)) return 'verify';
    if (!Number.isFinite(ts)) return 'rolling';
    const diff = ts - now;
    if (diff < 0) return 'closed';
    if (diff <= 2 * dayMs) return 'urgent';
    if (diff <= 7 * dayMs) return 'soon';
    return 'upcoming';
  };
  for (const row of getEvents(now)) {
    const progress = local.hackathonProgress[row.id] ?? 'not-started';
    const done = progress === 'submitted' || progress === 'skipped' || row.status === 'closed';
    const ts = radarTimestamp(row.action);
    const details = getEventDetails(row);
    const sources = [
      ...(row.source ? [{label:row.platform + ' listing',url:row.source}] : []),
      ...(details.links ?? [])
    ];
    items.push({
      uid:'hack:' + row.id,
      title:row.title,
      source:'Hackathon · ' + row.platform,
      deadline:row.action || '',
      ts,
      bucket:bucketFor(ts,done,row.status === 'review'),
      done,
      url:row.source || '',
      sources,
      verified:true,
      jump:'#hackathons/' + row.id,
      note:[row.note || '',details?.strategy ? 'Strategy: ' + details.strategy : ''].filter(Boolean).join(' — '),
      progressValue:progress,
      progressOptions:[['not-started','Not started'],['registered','Registered'],['submitted','Submitted'],['skipped','Skipped']],
      onProgress:val => { local.hackathonProgress[row.id] = val; }
    });
  }
  const socialRows = [
    ...twitterLinkedinPrograms.map(item => ({...item,key:'builtin-' + item.order})),
    ...local.twitterLinkedin.map((item,idx) => ({...item,order:twitterLinkedinPrograms.length + idx + 1,key:item.id ?? ('custom-' + idx),custom:true}))
  ];
  for (const row of socialRows) {
    const status = local.twitterLinkedinStatus[row.key] ?? row.status ?? 'listed';
    const done = status === 'done';
    const ts = radarTimestamp(row.deadline);
    items.push({
      uid:'social:' + row.key,
      title:row.title,
      source:'Twitter / LinkedIn · ' + row.category,
      deadline:row.deadline || '',
      ts,
      bucket:bucketFor(ts,done,status === 'review'),
      done,
      url:row.url || (row.sources?.[0]?.url ?? ''),
      sources:row.sources ?? (row.url ? [{label:row.urlLabel ?? linkLabel(row.url),url:row.url}] : []),
      verified:row.verified !== false && !row.custom,
      checked:row.checked || '',
      jump:'#twitter-linkedin',
      note:row.notes || '',
      progressValue:status,
      progressOptions:[['listed','Listed'],['review','Verify'],['progress','In progress'],['done','Done']],
      onProgress:val => { local.twitterLinkedinStatus[row.key] = val; }
    });
  }
  for (const row of local.study) {
    const done = Boolean(row.done);
    const ts = radarTimestamp(row.date);
    items.push({
      uid:row.id ?? ('study:' + row.track + ':' + row.title + ':' + row.date),
      title:row.title,
      source:'Study · ' + row.track,
      deadline:row.date || '',
      ts,
      bucket:bucketFor(ts,done,false),
      done,
      url:'',
      sources:[],
      verified:false,
      jump:'#study',
      note:row.notes || '',
      progressValue:done ? 'done' : 'open',
      progressOptions:[['open','Open'],['done','Done']],
      onProgress:val => { row.done = val === 'done'; }
    });
  }
  for (const collab of researchCollaborations) {
    const saved = local.collabDetails[collab.id] ?? {};
    const status = local.collabStatus[collab.id] ?? collab.status;
    const done = status === 'submitted';
    const deadline = saved.deadline || '';
    const ts = radarTimestamp(deadline);
    items.push({
      uid:'collab:' + collab.id,
      title:collab.title,
      source:'Research Collab · ' + collab.country,
      deadline,
      ts,
      bucket:bucketFor(ts,done,!saved.paperTitle),
      done,
      url:saved.url || '',
      sources:saved.url ? [{label:linkLabel(saved.url),url:saved.url}] : [],
      verified:Boolean(saved.paperTitle),
      checked:collab.checked,
      jump:'#study/research-collabs',
      note:(saved.paperTitle || collab.paperTitle) + ' — ' + collab.strategy,
      progressValue:status,
      progressOptions:[['planning','Planning'],['review','Lit review'],['experiments','Experiments'],['drafting','Drafting'],['submitted','Submitted']],
      onProgress:val => { local.collabStatus[collab.id] = val; }
    });
  }
  const nicheRows = [...nicheProPrograms,...local.nichePro];
  for (const row of nicheRows) {
    const status = local.nicheStatus[row.id] ?? 'researching';
    const done = status === 'awarded';
    const ts = radarTimestamp(row.deadline);
    items.push({
      uid:'niche:' + row.id,
      title:row.title,
      source:'Niche & Pro · ' + row.domain,
      deadline:row.deadline || '',
      ts,
      bucket:bucketFor(ts,done,false),
      done,
      url:row.url || '',
      sources:row.sources ?? (row.url ? [{label:linkLabel(row.url),url:row.url}] : []),
      verified:!row.custom,
      checked:row.checked || '',
      jump:'#niche-pro',
      note:row.funding + ' — ' + row.strategy,
      progressValue:status,
      progressOptions:[['researching','Researching'],['building','Building PoW'],['outreach','Reaching out'],['applied','Applied'],['awarded','Awarded']],
      onProgress:val => { local.nicheStatus[row.id] = val; }
    });
  }
  const trackNameById = new Map(atlasTracks.map(t => [t.id,t.name]));
  for (const row of [...atlasOpportunities,...local.atlasCustom]) {
    const status = local.atlasStatus[row.id] ?? 'discovering';
    const done = status === 'won';
    const ts = radarTimestamp(row.deadline);
    items.push({
      uid:'atlas:' + row.id,
      title:row.title,
      source:'Atlas · ' + (trackNameById.get(row.track) ?? row.track),
      deadline:row.deadline || '',
      ts,
      bucket:bucketFor(ts,done,false),
      done,
      url:row.url || '',
      sources:row.sources ?? (row.url ? [{label:linkLabel(row.url),url:row.url}] : []),
      verified:!row.custom,
      checked:row.checked || '',
      jump:'#atlas/' + row.track,
      note:row.reward + ' — ' + row.playbook,
      progressValue:status,
      progressOptions:[['discovering','Discovering'],['shortlisted','Shortlisted'],['preparing','Preparing'],['applied','Applied'],['won','Won']],
      onProgress:val => { local.atlasStatus[row.id] = val; }
    });
  }
  const bucketRank = {urgent:0,soon:1,upcoming:2,verify:3,rolling:4,closed:5,done:6};
  items.sort((a,b) =>
    bucketRank[a.bucket] - bucketRank[b.bucket] ||
    Number(local.focusIds.includes(b.uid)) - Number(local.focusIds.includes(a.uid)) ||
    a.ts - b.ts ||
    a.title.localeCompare(b.title)
  );
  return items;
}
const radarUi = {mode:'actionable',q:''};
function showRadar() {
  const panel = $('content');
  if (message) panel.append(element('p',message,'form-alert'));
  const items = collectRadarItems();
  const counts = {urgent:0,soon:0,focus:0,done:0,verify:0};
  for (const item of items) {
    if (item.bucket === 'urgent') counts.urgent++;
    if (item.bucket === 'soon') counts.soon++;
    if (local.focusIds.includes(item.uid) && !item.done) counts.focus++;
    if (item.done) counts.done++;
    if (item.bucket === 'verify') counts.verify++;
  }
  const stats = element('div','','radar-stats');
  for (const [num,label,cls] of [
    [counts.urgent,'Due in ≤ 48h','urgent'],
    [counts.soon,'Due this week (≤ 7d)','soon'],
    [counts.focus,'Pinned Focus ★','focus'],
    [counts.done + ' / ' + items.length,'Done or closed','done']
  ]) {
    const card = element('div','','stat-card ' + cls);
    card.append(element('strong',String(num)),element('span',label));
    stats.append(card);
  }
  const pct = items.length ? Math.round((counts.done / items.length) * 100) : 0;
  const progressWrap = element('div','','progress-wrap');
  const progressMeta = element('div','','progress-meta');
  progressMeta.append(element('span','Overall catch-up progress'),element('span',pct + '% (' + counts.done + ' of ' + items.length + ')'));
  const track = element('div','','progress-track');
  const fill = element('div','','progress-fill');
  fill.style.width = pct + '%';
  track.append(fill);
  progressWrap.append(progressMeta,track);

  const chipBar = element('div','','chip-bar');
  const chipDefs = [
    ['actionable','Actionable now'],
    ['urgent','Due ≤ 48h (' + counts.urgent + ')'],
    ['soon','This week (' + counts.soon + ')'],
    ['focus','Focus ★ (' + counts.focus + ')'],
    ['verify','Needs verify (' + counts.verify + ')'],
    ['done','Done (' + counts.done + ')'],
    ['all','All (' + items.length + ')']
  ];
  const search = element('input');
  search.type = 'search';
  search.value = radarUi.q;
  search.placeholder = 'Search deadlines, programs, or notes…';
  search.setAttribute('aria-label','Search catch-up radar');
  const countLabel = element('span','','meta');
  const toolbar = element('div','','toolbar');
  toolbar.append(search,countLabel);

  const quickForm = element('form','','quick-add');
  const quickInput = element('input');
  quickInput.type = 'text';
  quickInput.required = true;
  quickInput.placeholder = 'Quick add: Task or opportunity | YYYY-MM-DD | https://... (auto-pins to Focus ★)';
  quickInput.setAttribute('aria-label','Quick add task or deadline');
  const quickBtn = element('button','＋ Add to Radar','primary');
  quickBtn.type = 'submit';
  const quickAlert = element('span','','form-alert');
  quickForm.append(quickInput,quickBtn,quickAlert);
  quickForm.addEventListener('submit',event => {
    event.preventDefault();
    const parts = quickInput.value.split('|').map(v => v.trim());
    let [title = '',date = '',url = '',notes = ''] = parts;
    if (/^https?:\/\//.test(date) && !url) { url = date; date = ''; }
    if (!title || parts.length > 4 || !isValidIsoDate(date) || (url && !/^https?:\/\//.test(url))) {
      quickAlert.textContent = 'Format: Title | YYYY-MM-DD | https://link | Notes (date and link optional).';
      return;
    }
    if (url) {
      const id = 'social-' + crypto.randomUUID();
      local.twitterLinkedin.push({id,title,category:'Quick add',status:'progress',deadline:date || undefined,url,urlLabel:linkLabel(url),notes});
      local.focusIds = [...new Set([...local.focusIds,'social:' + id])];
    } else {
      const id = 'study-' + crypto.randomUUID();
      local.study.push({id,track:'DSA preparation',title,date,notes,done:false});
      local.focusIds = [...new Set([...local.focusIds,id])];
    }
    store();
    render('radar');
  });

  const body = element('div');
  const bucketLabel = {urgent:'Due ≤ 48h',soon:'This week',upcoming:'Upcoming',verify:'Verify',rolling:'Rolling',closed:'Closed',done:'Done'};
  const bucketClass = {urgent:'urgent',soon:'soon',upcoming:'upcoming',verify:'review',rolling:'',closed:'closed',done:'done'};
  function visible() {
    const q = radarUi.q.trim().toLowerCase();
    return items.filter(item => {
      const pinned = local.focusIds.includes(item.uid);
      const modeOk = radarUi.mode === 'all' ? true :
        radarUi.mode === 'actionable' ? !item.done && item.bucket !== 'closed' :
        radarUi.mode === 'focus' ? pinned && !item.done :
        item.bucket === radarUi.mode;
      return modeOk && [item.title,item.source,item.note,bucketLabel[item.bucket]].filter(Boolean).join(' ').toLowerCase().includes(q);
    });
  }
  let selectedRadarUid = null;
  function renderRows() {
    for (const chip of chipBar.children) chip.setAttribute('aria-pressed',String(chip.dataset.mode === radarUi.mode));
    const rows = visible();
    countLabel.textContent = rows.length + ' of ' + items.length + ' tracked';
    if (cardMode) {
      body.replaceChildren(renderOppCards(rows.map(item => {
        const pinned = local.focusIds.includes(item.uid);
        const pin = button(pinned ? '★' : '☆',() => {
          local.focusIds = pinned ? local.focusIds.filter(id => id !== item.uid) : [...local.focusIds,item.uid];
          store();
          render('radar');
        });
        pin.className = 'pin-btn';
        pin.setAttribute('aria-pressed',String(pinned));
        pin.setAttribute('aria-label',(pinned ? 'Unpin ' : 'Pin ') + item.title + ' to Focus today');
        const left = item.deadline && !item.done ? formatCountdown(item.deadline) : '';
        const drawerOpen = selectedRadarUid === item.uid;
        return {
          title:item.title,
          jump:item.jump,
          badges:[[bucketLabel[item.bucket],bucketClass[item.bucket]],[item.source.split(' · ')[0],'']],
          pin,
          mapBtn:createMapButton({
            sourceId:item.uid,
            title:item.title,
            parentId:mapParentForUid(item.uid),
            due:item.deadline || '',
            note:item.note || '',
            onMapped:() => renderRows()
          }),
          subtitle:item.source,
          reward:item.note || '',
          deadlineText:item.deadline ? displayDate(item.deadline) + (left ? ' · ' + left : '') : 'Rolling / open',
          statusControl:statusSelect('Status for ' + item.title,item.progressOptions,item.progressValue,val => {
            item.onProgress(val);
            render('radar');
          }),
          primaryUrl:item.url || '',
          drawerOpen,
          onToggleDrawer:() => { selectedRadarUid = drawerOpen ? null : item.uid; renderRows(); },
          drawerNode:drawerOpen ? buildEvidenceDrawer('radar-ev-' + item.uid,item.title,[['Source',item.source],['Deadline',item.deadline ? displayDate(item.deadline) : 'Rolling'],['Notes',item.note]],item.sources ?? (item.url ? [{label:linkLabel(item.url),url:item.url}] : []),item.verified,item.checked) : null
        };
      }),'Nothing matches this filter. Switch chips above to view all items.'));
      return;
    }
    body.replaceChildren(table(['★','Urgency','Item','Deadline','Status','Action'],rows.map(item => {
      const pinned = local.focusIds.includes(item.uid);
      const pin = button(pinned ? '★' : '☆',() => {
        local.focusIds = pinned ? local.focusIds.filter(id => id !== item.uid) : [...local.focusIds,item.uid];
        store();
        render('radar');
      });
      pin.className = 'pin-btn';
      pin.setAttribute('aria-pressed',String(pinned));
      pin.setAttribute('aria-label',(pinned ? 'Unpin ' : 'Pin ') + item.title + ' to Focus today');

      const titleBox = element('div');
      titleBox.append(link(item.title,item.jump));
      titleBox.append(element('span',item.source + (item.note ? ' · ' + item.note : ''),'meta'));

      const deadlineBox = element('div',item.deadline ? displayDate(item.deadline) : 'Rolling / open','deadline');
      if (item.deadline && !item.done) {
        const left = formatCountdown(item.deadline);
        if (left) deadlineBox.append(element('span',left,'meta'));
      }

      const statusControl = statusSelect('Status for ' + item.title,item.progressOptions,item.progressValue,val => {
        item.onProgress(val);
        render('radar');
      });

      const actionLinks = element('div','','row-actions');
      if (item.url) actionLinks.append(link('Open ↗',item.url));
      else actionLinks.append(link('View',item.jump));

      return [
        pin,
        element('span',bucketLabel[item.bucket],'pill ' + bucketClass[item.bucket]),
        titleBox,
        deadlineBox,
        statusControl,
        actionLinks
      ];
    }),'Nothing matches this filter. Switch chips above to view all items.'));
  }
  for (const [key,label] of chipDefs) {
    const chip = button(label,() => { radarUi.mode = key; renderRows(); });
    chip.className = 'chip';
    chip.dataset.mode = key;
    chipBar.append(chip);
  }
  search.addEventListener('input',() => { radarUi.q = search.value; renderRows(); });
  const headActions = element('div','','panel-actions');
  headActions.append(viewSwitch(() => render('radar')),button('Download CSV',() => csv('dayboard-catchup-radar.csv',[
    ['Focus','Urgency','Item','Source','Deadline','Status','Link','Notes'],
    ...visible().map(item => [local.focusIds.includes(item.uid) ? 'Yes' : 'No',bucketLabel[item.bucket],item.title,item.source,item.deadline ? displayDate(item.deadline) : 'Rolling',item.progressValue,item.url || item.jump,item.note])
  ])));
  renderRows();
  panel.append(
    sectionHead('Catch-up radar',headActions),
    element('p','One screen to catch up on everything by deadline. Star (★) items for Focus today, inspect primary sources inline, or switch between Cards and Table.'),
    stats,
    progressWrap,
    quickForm,
    chipBar,
    toolbar,
    body
  );
}
function showNichePro() {
  const panel = $('content');
  if (message) panel.append(element('p',message,'form-alert'));
  const statusLabels = {researching:'Researching',building:'Building PoW',outreach:'Reaching out',applied:'Applied',awarded:'Awarded'};
  const allRows = [...nicheProPrograms,...local.nichePro].map(row => ({
    ...row,
    pipeline:local.nicheStatus[row.id] ?? 'researching'
  }));
  const domains = [...new Set(allRows.map(row => row.domain))];
  const filters = element('div','','toolbar');
  const search = element('input');
  search.type = 'search';
  search.placeholder = 'Find a grant, fellowship, or strategy…';
  search.setAttribute('aria-label','Find a niche or professional program');
  const domainFilter = document.createElement('select');
  domainFilter.setAttribute('aria-label','Filter by domain');
  for (const [value,label] of [['all','All domains'],...domains.map(name => [name,name])]) {
    const option = element('option',label);
    option.value = value;
    domainFilter.append(option);
  }
  const pipeFilter = document.createElement('select');
  pipeFilter.setAttribute('aria-label','Filter by pipeline stage');
  for (const [value,label] of [['all','All stages'],...Object.entries(statusLabels)]) {
    const option = element('option',label);
    option.value = value;
    pipeFilter.append(option);
  }
  const count = element('span','','meta');
  filters.append(search,domainFilter,pipeFilter,count);
  const body = element('div');
  let selectedId = null;
  const visible = () => {
    const query = search.value.trim().toLowerCase();
    return allRows.filter(row =>
      (domainFilter.value === 'all' || row.domain === domainFilter.value) &&
      (pipeFilter.value === 'all' || row.pipeline === pipeFilter.value) &&
      [row.title,row.domain,row.funding,row.strategy,row.url,statusLabels[row.pipeline]].filter(Boolean).join(' ').toLowerCase().includes(query)
    );
  };
  const renderRows = () => {
    const rows = visible();
    count.textContent = rows.length + ' of ' + allRows.length + ' programs';
    if (cardMode) {
      body.replaceChildren(renderOppCards(rows.map(row => {
        const uid = 'niche:' + row.id;
        const pinned = local.focusIds.includes(uid);
        const pin = button(pinned ? '★' : '☆',() => {
          local.focusIds = pinned ? local.focusIds.filter(id => id !== uid) : [...local.focusIds,uid];
          store();
          renderRows();
        });
        pin.className = 'pin-btn';
        pin.setAttribute('aria-pressed',String(pinned));
        pin.setAttribute('aria-label',(pinned ? 'Unpin ' : 'Pin ') + row.title + ' to Focus');
        const drawerOpen = selectedId === row.id;
        const left = row.deadline ? formatCountdown(row.deadline) : '';
        return {
          title:row.title,
          badges:[[row.domain,''],[row.custom ? 'Local entry' : 'Verified',row.custom ? 'review' : 'verified']],
          pin,
          mapBtn:createMapButton({
            sourceId:uid,
            title:row.title,
            parentId:'niche-' + row.id,
            due:row.deadline || '',
            note:row.funding + ' — ' + row.strategy,
            onMapped:() => renderRows()
          }),
          subtitle:row.strategy,
          reward:row.funding,
          deadlineText:row.deadline ? 'Deadline: ' + displayDate(row.deadline) + (left ? ' · ' + left : '') : 'Rolling / cycle-based',
          statusControl:statusSelect('Pipeline stage for ' + row.title,Object.entries(statusLabels),row.pipeline,val => {
            row.pipeline = val;
            local.nicheStatus[row.id] = val;
          }),
          primaryUrl:row.url || '',
          removeBtn:row.custom ? removeButton('Remove ' + row.title,() => {
            local.nichePro = local.nichePro.filter(item => item.id !== row.id);
            delete local.nicheStatus[row.id];
            local.focusIds = local.focusIds.filter(id => id !== uid);
            render('niche-pro');
          }) : null,
          drawerOpen,
          onToggleDrawer:() => { selectedId = drawerOpen ? null : row.id; renderRows(); },
          drawerNode:drawerOpen ? buildEvidenceDrawer('niche-detail-' + row.id,row.title,[['Domain',row.domain],['Funding / Terms',row.funding],['Deadline',row.deadline ? displayDate(row.deadline) : 'Rolling / cycle-based'],['Entry strategy',row.strategy]],row.sources ?? (row.url ? [{label:linkLabel(row.url),url:row.url}] : []),!row.custom,row.checked) : null
        };
      }),'No niche programs match these filters.'));
      return;
    }
    const grid = table(['★','Program','Domain','Funding & deadline','Entry strategy','Pipeline','Source'],rows.map(row => {
      const uid = 'niche:' + row.id;
      const pinned = local.focusIds.includes(uid);
      const pin = button(pinned ? '★' : '☆',() => {
        local.focusIds = pinned ? local.focusIds.filter(id => id !== uid) : [...local.focusIds,uid];
        store();
        renderRows();
      });
      pin.className = 'pin-btn';
      pin.setAttribute('aria-pressed',String(pinned));
      pin.setAttribute('aria-label',(pinned ? 'Unpin ' : 'Pin ') + row.title + ' to Focus');
      const toggleId = 'niche-toggle-' + row.id;
      const titleBox = element('div');
      titleBox.append(evidenceToggle(toggleId,row.title,selectedId === row.id,() => {
        selectedId = selectedId === row.id ? null : row.id;
        renderRows();
        document.getElementById(toggleId)?.focus({preventScroll:true});
      }));
      titleBox.append(element('span',row.custom ? 'Local entry' : (row.checked ? 'Verified · ' + row.checked : 'Verified source'),'meta'));
      const fundingBox = element('div',row.funding);
      if (row.deadline) {
        const left = formatCountdown(row.deadline);
        fundingBox.append(element('span','Deadline: ' + displayDate(row.deadline) + (left ? ' · ' + left : ''),'meta'));
      }
      const pipeSelect = statusSelect('Pipeline stage for ' + row.title,Object.entries(statusLabels),row.pipeline,val => {
        row.pipeline = val;
        local.nicheStatus[row.id] = val;
      });
      const actionBox = element('div','','row-actions');
      actionBox.append(row.url ? link(linkLabel(row.url),row.url) : document.createTextNode('—'));
      if (row.custom) {
        actionBox.append(removeButton('Remove ' + row.title,() => {
          local.nichePro = local.nichePro.filter(item => item.id !== row.id);
          delete local.nicheStatus[row.id];
          local.focusIds = local.focusIds.filter(id => id !== uid);
          render('niche-pro');
        }));
      }
      return [pin,titleBox,row.domain,fundingBox,row.strategy,pipeSelect,actionBox];
    }),'No niche programs match these filters.');
    if (selectedId) {
      const row = rows.find(r => r.id === selectedId);
      if (row) {
        injectDrawerRow(grid,'niche-toggle-' + selectedId,7,buildEvidenceDrawer(
          'niche-detail-' + selectedId,
          row.title,
          [['Domain',row.domain],['Funding / Terms',row.funding],['Deadline',row.deadline ? displayDate(row.deadline) : 'Rolling / cycle-based'],['Entry strategy',row.strategy]],
          row.sources ?? (row.url ? [{label:linkLabel(row.url),url:row.url}] : []),
          !row.custom,
          row.checked
        ));
      }
    }
    body.replaceChildren(grid);
  };
  search.addEventListener('input',renderRows);
  domainFilter.addEventListener('change',renderRows);
  pipeFilter.addEventListener('change',renderRows);
  renderRows();

  const checklistBox = note('Professional readiness playbook','',true);
  checklistBox.open = true;
  const checkListEl = element('div','','research-checks');
  const checkSummary = element('span');
  const refreshCheckSummary = () => {
    checkSummary.textContent = local.proChecks.length + ' / ' + proReadinessChecklist.length + ' completed';
  };
  for (const [idx,text] of proReadinessChecklist.entries()) {
    const label = element('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = local.proChecks.includes(idx);
    input.addEventListener('change',() => {
      local.proChecks = input.checked ? [...new Set([...local.proChecks,idx])] : local.proChecks.filter(i => i !== idx);
      store();
      refreshCheckSummary();
    });
    label.append(input,document.createTextNode(text));
    checkListEl.append(label);
  }
  refreshCheckSummary();
  const checkActions = element('div','','check-actions');
  checkActions.append(checkSummary,button('Reset checklist',() => {
    local.proChecks = [];
    for (const input of checkListEl.querySelectorAll('input')) input.checked = false;
    store();
    refreshCheckSummary();
  }));
  checklistBox.append(checkActions,checkListEl);

  const nicheHeadActions = element('div','','panel-actions');
  nicheHeadActions.append(viewSwitch(() => render('niche-pro')),button('Download CSV',() => csv('dayboard-niche-pro-programs.csv',[
    ['Focus','Program','Domain','Funding','Deadline','Entry strategy','Pipeline','Link'],
    ...visible().map(row => [local.focusIds.includes('niche:' + row.id) ? 'Yes' : 'No',row.title,row.domain,row.funding,row.deadline || 'Rolling',row.strategy,statusLabels[row.pipeline],row.url || ''])
  ])));
  panel.append(
    sectionHead('Niche & pro programs',nicheHeadActions),
    element('p','High-signal fellowships, R&D grants, security rewards, and protocol ecosystems researched from the web — paired with concrete entry strategies and pipeline tracking.'),
    checklistBox,
    filters,
    body
  );
  addForm(panel,'Add niche or pro programs in plain text','Program | Domain | Funding or YYYY-MM-DD | https://... | Entry strategy',lines => {
    const parsed = lines.map(line => line.split('|').map(v => v.trim()));
    if (!parsed.length || parsed.some(parts => !parts[0] || parts.length > 5 || (parts[3] && !/^https?:\/\//.test(parts[3])))) {
      return 'Use: Program | Domain | Funding or YYYY-MM-DD | https://link | Strategy.';
    }
    local.nichePro.push(...parsed.map(([title,domain = 'Fellowship',fundingOrDate = 'Rolling',url = '',strategy = '']) => {
      const isDate = /^\d{4}-\d{2}-\d{2}$/.test(fundingOrDate);
      return {
        id:'niche-custom-' + crypto.randomUUID(),
        title,
        domain:domain || 'Fellowship',
        funding:isDate ? 'Deadline tracked' : (fundingOrDate || 'Rolling'),
        deadline:isDate ? fundingOrDate : undefined,
        url,
        strategy:strategy || 'Review docs and ship a minimal proof-of-work contribution first.',
        custom:true
      };
    }));
  },() => render('niche-pro'));
}
function showAtlas(initialTrack) {
  const panel = $('content');
  if (message) panel.append(element('p',message,'form-alert'));
  const stageLabels = {discovering:'Discovering',shortlisted:'Shortlisted',preparing:'Preparing',applied:'Applied',won:'Won'};
  const trackById = new Map(atlasTracks.map(t => [t.id,t]));
  const allRows = [...atlasOpportunities,...local.atlasCustom].map(row => ({
    ...row,
    stage:local.atlasStatus[row.id] ?? 'discovering'
  }));
  let selectedTrack = trackById.has(initialTrack) ? initialTrack : 'all';
  let activePreset = 'all';

  const trackGrid = element('div','','atlas-tracks');
  const allCard = button('',() => {
    selectedTrack = 'all';
    history.replaceState(null,'','#atlas');
    renderRows();
  });
  allCard.className = 'atlas-track-card';
  allCard.dataset.track = 'all';
  allCard.append(element('strong','All ' + atlasTracks.length + ' tracks (' + allRows.length + ')'),element('span','Research labs, kernel/compilers, quant, CTFs, security audits, CFPs, travel grants, micro-grants, GovTech, silicon, cloud & DevRel'));
  trackGrid.append(allCard);
  for (const track of atlasTracks) {
    const total = allRows.filter(r => r.track === track.id).length;
    const card = button('',() => {
      selectedTrack = track.id;
      history.replaceState(null,'','#atlas/' + track.id);
      renderRows();
    });
    card.className = 'atlas-track-card';
    card.dataset.track = track.id;
    card.append(element('strong',track.name + ' (' + total + ')'),element('span',track.summary));
    trackGrid.append(card);
  }

  const presetDefs = [
    ['all','All items'],
    ['deadlines','Fixed deadlines'],
    ['paid','Stipends, cash & credits'],
    ['students','Student-eligible'],
    ['india','India-eligible'],
    ['active','Shortlisted / Active']
  ];
  const presetBar = element('div','','preset-bar');
  const filters = element('div','','toolbar');
  const search = element('input');
  search.type = 'search';
  search.placeholder = 'Find research, quant, kernel, CTF, CFP, grant, or credits…';
  search.setAttribute('aria-label','Find an opportunity in Opportunity Atlas');
  const eligOptions = ['all',...new Set(allRows.flatMap(r => r.eligibility ?? []))];
  const eligFilter = document.createElement('select');
  eligFilter.setAttribute('aria-label','Filter by eligibility');
  for (const val of eligOptions) {
    const opt = element('option',val === 'all' ? 'All eligibility' : val);
    opt.value = val;
    eligFilter.append(opt);
  }
  eligFilter.value = 'all';
  const benefitOptions = ['all',...new Set(allRows.map(r => r.benefitType).filter(Boolean))];
  const benefitFilter = document.createElement('select');
  benefitFilter.setAttribute('aria-label','Filter by benefit type');
  for (const val of benefitOptions) {
    const opt = element('option',val === 'all' ? 'All benefits' : val);
    opt.value = val;
    benefitFilter.append(opt);
  }
  benefitFilter.value = 'all';
  const stageFilter = document.createElement('select');
  stageFilter.setAttribute('aria-label','Filter by stage');
  for (const [val,label] of [['all','All stages'],...Object.entries(stageLabels)]) {
    const opt = element('option',label);
    opt.value = val;
    stageFilter.append(opt);
  }
  stageFilter.value = 'all';
  const count = element('span','','meta');
  filters.append(search,eligFilter,benefitFilter,stageFilter,count);
  const body = element('div');
  let selectedAtlasId = null;

  const matchesPreset = row => {
    if (activePreset === 'deadlines') return Boolean(row.deadline);
    if (activePreset === 'paid') return /Stipend|Cash|Micro-Grant|Compute|Grant|Prize/i.test(row.benefitType) || /\$|€|₹|CHF|JPY|credits/i.test(row.reward);
    if (activePreset === 'students') return (row.eligibility ?? []).includes('Students');
    if (activePreset === 'india') return (row.eligibility ?? []).includes('India-eligible');
    if (activePreset === 'active') return row.stage !== 'discovering';
    return true;
  };
  const visible = () => {
    const q = search.value.trim().toLowerCase();
    const list = allRows.filter(row =>
      (selectedTrack === 'all' || row.track === selectedTrack) &&
      matchesPreset(row) &&
      (eligFilter.value === 'all' || (row.eligibility ?? []).includes(eligFilter.value)) &&
      (benefitFilter.value === 'all' || row.benefitType === benefitFilter.value) &&
      (stageFilter.value === 'all' || row.stage === stageFilter.value) &&
      [row.title,trackById.get(row.track)?.name,row.benefitType,row.reward,row.cadence,row.playbook,...(row.eligibility ?? []),stageLabels[row.stage]].filter(Boolean).join(' ').toLowerCase().includes(q)
    );
    if (activePreset === 'deadlines') list.sort((a,b) => String(a.deadline).localeCompare(String(b.deadline)));
    return list;
  };

  for (const [key,label] of presetDefs) {
    const pill = button(label,() => { activePreset = key; renderRows(); });
    pill.className = 'preset-pill';
    pill.dataset.preset = key;
    presetBar.append(pill);
  }

  const renderRows = () => {
    for (const card of trackGrid.children) card.setAttribute('aria-pressed',String(card.dataset.track === selectedTrack));
    for (const pill of presetBar.children) pill.setAttribute('aria-pressed',String(pill.dataset.preset === activePreset));
    const rows = visible();
    count.textContent = rows.length + ' of ' + allRows.length + ' opportunities';
    if (cardMode) {
      body.replaceChildren(renderOppCards(rows.map(row => {
        const uid = 'atlas:' + row.id;
        const pinned = local.focusIds.includes(uid);
        const pin = button(pinned ? '★' : '☆',() => {
          local.focusIds = pinned ? local.focusIds.filter(id => id !== uid) : [...local.focusIds,uid];
          store();
          renderRows();
        });
        pin.className = 'pin-btn';
        pin.setAttribute('aria-pressed',String(pinned));
        pin.setAttribute('aria-label',(pinned ? 'Unpin ' : 'Pin ') + row.title + ' to Focus');
        const mapBtn = createMapButton({
          sourceId:uid,
          title:row.title,
          parentId:'atlas-' + row.id,
          due:row.deadline || '',
          note:(row.reward ? row.reward + ' — ' : '') + (row.playbook || ''),
          onMapped:() => renderRows()
        });
        const drawerOpen = selectedAtlasId === row.id;
        const timeMeta = row.deadline ? 'Target: ' + displayDate(row.deadline) + (formatCountdown(row.deadline) ? ' · ' + formatCountdown(row.deadline) : '') : row.cadence;
        return {
          title:row.title,
          badges:[[trackById.get(row.track)?.name ?? row.track,''],[row.custom ? 'Local entry' : 'Verified',row.custom ? 'review' : 'verified']],
          pin,
          mapBtn,
          subtitle:row.playbook,
          reward:row.reward,
          deadlineText:row.benefitType + ' · ' + timeMeta,
          statusControl:statusSelect('Stage for ' + row.title,Object.entries(stageLabels),row.stage,val => {
            row.stage = val;
            local.atlasStatus[row.id] = val;
          }),
          primaryUrl:row.url || '',
          removeBtn:row.custom ? removeButton('Remove ' + row.title,() => {
            local.atlasCustom = local.atlasCustom.filter(item => item.id !== row.id);
            delete local.atlasStatus[row.id];
            local.focusIds = local.focusIds.filter(id => id !== uid);
            render('atlas',selectedTrack === 'all' ? '' : selectedTrack);
          }) : null,
          drawerOpen,
          onToggleDrawer:() => { selectedAtlasId = drawerOpen ? null : row.id; renderRows(); },
          drawerNode:drawerOpen ? buildEvidenceDrawer('atlas-detail-' + row.id,row.title,[['Track',trackById.get(row.track)?.name ?? row.track],['Benefit',row.reward],['Schedule / Cadence',row.deadline ? displayDate(row.deadline) : row.cadence],['Eligibility',(row.eligibility ?? []).join(' · ')],['Action playbook',row.playbook]],row.sources ?? (row.url ? [{label:linkLabel(row.url),url:row.url}] : []),!row.custom,row.checked) : null
        };
      }),'No opportunities match these filters.'));
      return;
    }
    const grid = table(['★','Opportunity','Track','Benefit & timeline','Next action','Stage','Source'],rows.map(row => {
      const uid = 'atlas:' + row.id;
      const pinned = local.focusIds.includes(uid);
      const pin = button(pinned ? '★' : '☆',() => {
        local.focusIds = pinned ? local.focusIds.filter(id => id !== uid) : [...local.focusIds,uid];
        store();
        renderRows();
      });
      pin.className = 'pin-btn';
      pin.setAttribute('aria-pressed',String(pinned));
      pin.setAttribute('aria-label',(pinned ? 'Unpin ' : 'Pin ') + row.title + ' to Focus');

      const toggleId = 'atlas-toggle-' + row.id;
      const titleBox = element('div');
      titleBox.append(evidenceToggle(toggleId,row.title,selectedAtlasId === row.id,() => {
        selectedAtlasId = selectedAtlasId === row.id ? null : row.id;
        renderRows();
        document.getElementById(toggleId)?.focus({preventScroll:true});
      }));
      titleBox.append(element('span',(row.eligibility ?? []).join(' · '),'meta'));

      const benefitBox = element('div',row.reward);
      const timeMeta = row.deadline ? 'Target: ' + displayDate(row.deadline) + (formatCountdown(row.deadline) ? ' · ' + formatCountdown(row.deadline) : '') : row.cadence;
      benefitBox.append(element('span',row.benefitType + ' · ' + timeMeta,'meta'));

      const stageControl = statusSelect('Stage for ' + row.title,Object.entries(stageLabels),row.stage,val => {
        row.stage = val;
        local.atlasStatus[row.id] = val;
      });

      const actionBox = element('div','','row-actions');
      actionBox.append(row.url ? link(linkLabel(row.url),row.url) : document.createTextNode('—'));
      if (row.custom) {
        actionBox.append(removeButton('Remove ' + row.title,() => {
          local.atlasCustom = local.atlasCustom.filter(item => item.id !== row.id);
          delete local.atlasStatus[row.id];
          local.focusIds = local.focusIds.filter(id => id !== uid);
          render('atlas',selectedTrack === 'all' ? '' : selectedTrack);
        }));
      }
      return [pin,titleBox,trackById.get(row.track)?.name ?? row.track,benefitBox,row.playbook,stageControl,actionBox];
    }),'No opportunities match these filters.');
    if (selectedAtlasId) {
      const row = rows.find(r => r.id === selectedAtlasId);
      if (row) {
        injectDrawerRow(grid,'atlas-toggle-' + selectedAtlasId,7,buildEvidenceDrawer(
          'atlas-detail-' + selectedAtlasId,
          row.title,
          [['Track',trackById.get(row.track)?.name ?? row.track],['Benefit',row.reward],['Schedule / Cadence',row.deadline ? displayDate(row.deadline) : row.cadence],['Eligibility',(row.eligibility ?? []).join(' · ')],['Action playbook',row.playbook]],
          row.sources ?? (row.url ? [{label:linkLabel(row.url),url:row.url}] : []),
          !row.custom,
          row.checked
        ));
      }
    }
    body.replaceChildren(grid);
  };

  search.addEventListener('input',renderRows);
  eligFilter.addEventListener('change',renderRows);
  benefitFilter.addEventListener('change',renderRows);
  stageFilter.addEventListener('change',renderRows);
  renderRows();

  const atlasHeadActions = element('div','','panel-actions');
  atlasHeadActions.append(viewSwitch(() => render('atlas',selectedTrack === 'all' ? '' : selectedTrack)),button('Download CSV',() => csv('dayboard-opportunity-atlas.csv',[
    ['Focus','Opportunity','Track','Benefit type','Reward','Timeline','Eligibility','Next action','Stage','Link'],
    ...visible().map(row => [local.focusIds.includes('atlas:' + row.id) ? 'Yes' : 'No',row.title,trackById.get(row.track)?.name ?? row.track,row.benefitType,row.reward,row.deadline || row.cadence,row.eligibility.join(' | '),row.playbook,stageLabels[row.stage],row.url || ''])
  ])));
  panel.append(
    sectionHead('Opportunity atlas',atlasHeadActions),
    element('p',atlasTracks.length + ' verified opportunity tracks beyond hackathons & standard FOSS: research labs, kernels/compilers, quant finance, CTFs, security audits, CFPs, travel scholarships, micro-grants, GovTech/seed schemes, silicon/space, GPU/cloud credits & DevRel.'),
    trackGrid,
    presetBar,
    filters,
    body
  );
  addForm(panel,'Add opportunity to Atlas','Title | Track ID (' + atlasTracks.map(t => t.id).join(', ') + ') | Reward | YYYY-MM-DD or Cadence | https://... | Next action',lines => {
    const parsed = lines.map(line => line.split('|').map(v => v.trim()));
    if (!parsed.length || parsed.some(parts => !parts[0] || parts.length > 6 || (parts[1] && !trackById.has(parts[1])) || (parts[4] && !/^https?:\/\//.test(parts[4])))) {
      return 'Use: Title | track-id | Reward | YYYY-MM-DD or Cadence | https://link | Next action.';
    }
    local.atlasCustom.push(...parsed.map(([title,track = 'research-labs',reward = 'Opportunity',cadenceOrDate = 'Rolling',url = '',playbook = '']) => {
      const isDate = /^\d{4}-\d{2}-\d{2}$/.test(cadenceOrDate) && isValidIsoDate(cadenceOrDate);
      return {
        id:'atlas-custom-' + crypto.randomUUID(),
        track:trackById.has(track) ? track : 'research-labs',
        title,
        benefitType:'Custom',
        reward:reward || 'Opportunity',
        cadence:isDate ? 'Fixed deadline' : (cadenceOrDate || 'Rolling'),
        ...(isDate ? {deadline:cadenceOrDate} : {}),
        eligibility:['India-eligible','Global Remote'],
        playbook:playbook || 'Review eligibility and prepare application materials.',
        url,
        custom:true
      };
    }));
  },() => render('atlas',selectedTrack === 'all' ? '' : selectedTrack));
}
function showMap() {
  const panel = $('content');
  const openCaptureBtn = button('＋ Capture text',() => {},'primary');
  openCaptureBtn.id = 'open-capture';
  panel.append(
    sectionHead('Interactive node map',openCaptureBtn),
    element('p','Click any node to inspect verified primary sources, edit tasks, or capture nested branches and dependencies — all inside this single page.')
  );
  const shell = element('div','','embedded-map-shell');
  const top = element('div','','embedded-map-top');
  const searchWrap = element('label','','search');
  const searchIcon = element('span','⌕');
  searchIcon.setAttribute('aria-hidden','true');
  const searchInput = element('input');
  searchInput.id = 'search';
  searchInput.type = 'search';
  searchInput.placeholder = 'Find any node…';
  searchInput.setAttribute('aria-label','Find any node');
  searchWrap.append(searchIcon,searchInput);
  top.append(searchWrap);

  const workspace = element('div','','workspace');
  const outlineBox = element('aside','','map-box outline');
  const outlineHead = element('div','','map-box-head');
  const collapseBtn = button('Collapse all',() => {},'quiet');
  collapseBtn.id = 'collapse';
  outlineHead.append(element('h3','Outline'),collapseBtn);
  const tree = element('div');
  tree.id = 'tree';
  outlineBox.append(outlineHead,tree);

  const mapBox = element('section','','map-box');
  const mapHead = element('div','','map-box-head');
  const focusBtn = button('Focus branch',() => {},'quiet');
  focusBtn.id = 'focus';
  focusBtn.setAttribute('aria-pressed','false');
  mapHead.append(element('h3','Graph'),focusBtn);
  const viewport = element('div');
  viewport.id = 'viewport';
  viewport.tabIndex = 0;
  viewport.setAttribute('aria-label','Interactive node map');
  const wires = document.createElement('canvas');
  wires.id = 'wires';
  wires.setAttribute('aria-hidden','true');
  const nodes = element('div');
  nodes.id = 'nodes';
  viewport.append(wires,nodes);
  const mapFoot = element('div','','map-footer');
  const legend = element('div','','legend');
  const l1 = element('span'); l1.append(element('i'),document.createTextNode(' Parent'));
  const l2 = element('span'); l2.append(element('i','','dash'),document.createTextNode(' Relation'));
  legend.append(l1,l2);
  const zoomBox = element('div','','zoom');
  const outBtn = button('−',() => {},'quiet'); outBtn.id = 'out'; outBtn.setAttribute('aria-label','Zoom out');
  const fitBtn = button('Fit',() => {},'quiet'); fitBtn.id = 'fit'; fitBtn.setAttribute('aria-label','Fit map');
  const inBtn = button('+',() => {},'quiet'); inBtn.id = 'in'; inBtn.setAttribute('aria-label','Zoom in');
  zoomBox.append(outBtn,fitBtn,inBtn);
  mapFoot.append(legend,zoomBox);
  mapBox.append(mapHead,viewport,mapFoot);

  const detailBox = element('aside','','map-box detail');
  const detailHead = element('div','','map-box-head');
  detailHead.append(element('h3','Node details & evidence'));
  const inspector = element('div');
  inspector.id = 'inspector';
  detailBox.append(detailHead,inspector);

  workspace.append(outlineBox,mapBox,detailBox);

  const foot = element('div','','map-foot');
  const storageSpan = element('span','Changes stay in this browser.');
  storageSpan.id = 'storage';
  foot.append(storageSpan);
  const msg = element('div','','message');
  msg.id = 'message';
  msg.setAttribute('role','status');

  const capDialog = element('dialog');
  capDialog.id = 'capture';
  const capForm = element('form');
  capForm.id = 'capture-form';
  const capHead = element('div','','panel-head');
  const closeCap = button('×',() => {},'quiet'); closeCap.id = 'close-capture'; closeCap.setAttribute('aria-label','Close capture');
  capHead.append(element('h2','Capture plain text'),closeCap);
  const capLabel = element('label','Tasks');
  const capText = document.createElement('textarea');
  capText.id = 'capture-text';
  capText.rows = 6;
  capText.maxLength = 12000;
  capText.required = true;
  capText.placeholder = 'Read the hackathon rules\n  Check team eligibility\nReview a GSoC organization';
  capLabel.append(capText);
  const capRoute = element('p','','route'); capRoute.id = 'route';
  const capErr = element('span','','form-alert'); capErr.id = 'capture-error';
  const capSubmit = element('button','Add to map','primary'); capSubmit.type = 'submit';
  const capFoot = element('div','','form-footer');
  capFoot.append(capErr,capSubmit);
  capForm.append(capHead,element('p','Type one task per line. Dayboard routes tasks automatically and preserves links.'),capLabel,capRoute,capFoot);
  capDialog.append(capForm);

  shell.append(top,workspace,foot,msg,capDialog);
  panel.append(shell);
  mountMap(panel,{onOpenSection: href => { location.hash = href.replace(/^\.\//,''); }});
}
const commandCtx = {events:() => getEvents(),collaborations:researchCollaborations};
const commandView = show => () => show($('content'),commandCtx);
const views = {'agent':commandView(showAgent),'repos':commandView(showRepos),'accounts':commandView(showAccounts),'social':commandView(showSocial),'research':commandView(showResearch),'radar':showRadar,'hackathons':showHackathons,'open-source':showOpen,'bug-bounty':showBug,'study':showStudy,'twitter-linkedin':showTwitterLinkedin,'niche-pro':showNichePro,'atlas':showAtlas,'map':showMap};
function render(section,openId,organizationId) {
  active = Object.hasOwn(views,section) ? section : 'radar';
  $('content').replaceChildren();
  views[active](openId,organizationId);
  for (const item of document.querySelectorAll('[data-section]')) {
    if (item.dataset.section === active) item.setAttribute('aria-current','true');
    else item.removeAttribute('aria-current');
  }
  updateOverview();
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
function updateOverview() {
  const now = Date.now();
  const currentEvents = getEvents(now);
  const radarItems = collectRadarItems(now);
  const nextRadar = radarItems.find(item => !item.done && Number.isFinite(item.ts) && item.ts >= now && item.bucket !== 'verify');
  const firstHack = currentEvents.find(row => row.rank === 1);
  const nextEntry = nextRadar ?? firstHack;
  $('next').href = nextRadar ? nextRadar.jump : (firstHack ? '#hackathons/' + firstHack.id : '#radar');
  $('next-name').textContent = nextEntry?.title ?? 'No upcoming deadline';
  const nextDeadline = nextRadar ? nextRadar.deadline : (firstHack ? nextAction(firstHack) : '');
  const countdown = nextDeadline ? preciseCountdown(nextDeadline,now) : '';
  $('next-date').textContent = nextEntry ? displayDate(nextDeadline) + (countdown ? ' · ' + countdown : '') : '';
  $('next-date').dataset.deadline = nextEntry && nextDeadline ? nextDeadline : '';
  $('next-date').dataset.label = nextEntry ? displayDate(nextDeadline) : '';
  const upcomingCount = currentEvents.filter(row => row.status === 'upcoming').length;
  const totalOrgs = featuredOrganizations.length + programOrganizations.length + local.organizations.length;
  const totalBugs = 1 + local.bugBounties.length;
  const openStudy = local.study.filter(row => !row.done).length + researchCollaborations.filter(c => (local.collabStatus[c.id] ?? c.status) !== 'submitted').length;
  const totalStudyItems = local.study.length + researchCollaborations.length;
  const totalSocial = twitterLinkedinPrograms.length + local.twitterLinkedin.length;
  const verifySocial = twitterLinkedinPrograms.filter(row => (local.twitterLinkedinStatus['builtin-' + row.order] ?? row.status) === 'review').length +
    local.twitterLinkedin.filter((row,idx) => (local.twitterLinkedinStatus[row.id ?? ('custom-' + idx)] ?? row.status) === 'review').length;
  const focusCount = radarItems.filter(item => local.focusIds.includes(item.uid) && !item.done).length;
  const urgentCount = radarItems.filter(item => item.bucket === 'urgent').length;
  const actionableUpcoming = radarItems.filter(item => !item.done && Number.isFinite(item.ts) && item.ts >= now).length;
  const totalNiche = nicheProPrograms.length + local.nichePro.length;
  const activeNiche = [...nicheProPrograms,...local.nichePro].filter(row => (local.nicheStatus[row.id] ?? 'researching') !== 'researching').length;
  const totalAtlas = atlasOpportunities.length + local.atlasCustom.length;
  const activeAtlas = [...atlasOpportunities,...local.atlasCustom].filter(row => (local.atlasStatus[row.id] ?? 'discovering') !== 'discovering').length;
  const captions = {
    'radar':urgentCount + ' urgent · ' + (focusCount ? focusCount + ' focus ★' : actionableUpcoming + ' upcoming'),
    'hackathons':upcomingCount + ' upcoming · ' + currentEvents.length + ' total',
    'open-source':totalOrgs + ' orgs · ' + programs.length + ' programs',
    'bug-bounty':totalBugs + (totalBugs === 1 ? ' program' : ' programs'),
    'study':openStudy + ' active · ' + totalStudyItems + ' items',
    'twitter-linkedin':totalSocial + ' items' + (verifySocial ? ' · ' + verifySocial + ' verify' : ''),
    'niche-pro':totalNiche + ' programs' + (activeNiche ? ' · ' + activeNiche + ' active' : ''),
    'atlas':totalAtlas + ' across ' + atlasTracks.length + ' tracks' + (activeAtlas ? ' · ' + activeAtlas + ' active' : ''),
    'map':'Interactive graph',
    'agent':'Live queue · reminders',
    'repos':'GitHub ↔ deadlines',
    'accounts':'Multiple Gmail accounts',
    'social':'@VICTRV0ND00M and more',
    'research':'Papers & collaborations'
  };
  for (const tile of $('topics').querySelectorAll('.topic')) {
    const caption = tile.querySelector('small');
    if (caption && captions[tile.dataset.section]) caption.textContent = captions[tile.dataset.section];
  }
  const heroMetrics = $('hero-metrics');
  if (heroMetrics) {
    const verifiedCount = radarItems.filter(item => item.verified).length;
    heroMetrics.replaceChildren(...[
      [String(radarItems.length),'Tracked items'],
      [String(atlasTracks.length) + ' · ' + totalAtlas,'Atlas tracks / ops'],
      [String(verifiedCount),'Verified sources'],
      [String(actionableUpcoming),'Open deadlines']
    ].map(([num,label]) => {
      const box = element('div','','hero-metric');
      box.append(element('strong',num),element('span',label));
      return box;
    }));
  }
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
window.addEventListener('storage',event => {
  if (event.key !== storageKey && event.key !== null) return;
  loadLocal();
  render(active);
});
setInterval(() => {
  if (document.hidden) return;
  updateOverview();
},10000);
setInterval(() => {
  if (document.hidden) return;
  const nextDate = $('next-date');
  const deadline = nextDate?.dataset?.deadline;
  if (deadline) nextDate.textContent = nextDate.dataset.label + ' · ' + preciseCountdown(deadline);
  tickCountdowns($('content'));
},1000);
$('export-json').addEventListener('click',() => download('dayboard-opportunities.json','application/json',JSON.stringify({hackathons:getEvents().map(event=>({...event,details:getEventDetails(event)})),programs,programBriefs,twitterLinkedinPrograms,nicheProPrograms:[...nicheProPrograms,...local.nichePro],atlasTracks,atlasOpportunities:[...atlasOpportunities,...local.atlasCustom],researchCollaborations,bugBountyStrategies,studyStrategies,organizations:featuredOrganizations,programOrganizations,selectionResearch:aossieResearch,summerOfBitcoin:sobData,bugBounty:[juspay,...local.bugBounties],browserWorkspace:local},null,2)));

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
mountClock($('live-clock'));
startAgent(commandCtx);
