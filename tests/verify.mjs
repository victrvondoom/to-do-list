import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

const dist = path.resolve(import.meta.dirname, '../dist');
const mod = file => import(pathToFileURL(path.join(dist, file)).href);

class MockNode {
  constructor(tag = '#text', text = '') {
    this.tagName = tag.toUpperCase();
    this._text = text;
    this.children = [];
    this.attributes = new Map();
    this.dataset = {};
    this.listeners = new Map();
    this.style = {};
    this.value = '';
    this.checked = false;
    this.disabled = false;
    this.open = false;
    this.isConnected = true;
    this.clientWidth = 800;
    this.clientHeight = 500;
    this.elements = {username:{value:''}};
    this.classList = {
      _set: new Set(),
      add: (...cls) => cls.forEach(c => this.classList._set.add(c)),
      remove: (...cls) => cls.forEach(c => this.classList._set.delete(c)),
      toggle: (c, f) => (f === undefined ? (this.classList._set.has(c) ? this.classList._set.delete(c) : this.classList._set.add(c)) : (f ? this.classList._set.add(c) : this.classList._set.delete(c))),
      contains: c => this.classList._set.has(c)
    };
  }
  set className(v) { this.classList._set = new Set(String(v).split(/\s+/).filter(Boolean)); }
  get className() { return [...this.classList._set].join(' '); }
  set id(v) { this._id = v; idMap.set(v, this); }
  get id() { return this._id; }
  set textContent(v) { this._text = String(v ?? ''); this.children = []; }
  get textContent() { return this._text + this.children.map(c => c.textContent).join(''); }
  append(...nodes) {
    for (const n of nodes) {
      if (n == null) continue;
      if (n instanceof MockNode && n.tagName === '#FRAGMENT') {
        this.append(...n.children);
        continue;
      }
      const node = typeof n === 'string' ? new MockNode('#text', n) : n;
      node.parentNode = this;
      this.children.push(node);
      if (this.tagName === 'SELECT' && node.tagName === 'OPTION' && this.children.length === 1) {
        this.value = node.value;
      }
    }
  }
  prepend(...nodes) {
    for (const n of [...nodes].reverse()) {
      const node = typeof n === 'string' ? new MockNode('#text', n) : n;
      node.parentNode = this;
      this.children.unshift(node);
    }
  }
  insertBefore(newNode, ref) {
    newNode.parentNode = this;
    const idx = this.children.indexOf(ref);
    if (idx >= 0) this.children.splice(idx, 0, newNode);
    else this.children.push(newNode);
  }
  replaceChildren(...nodes) { this.children = []; this._text = ''; this.append(...nodes); }
  after(...nodes) {
    if (!this.parentNode) return;
    const idx = this.parentNode.children.indexOf(this);
    const wrapped = nodes.map(n => { n.parentNode = this.parentNode; return n; });
    this.parentNode.children.splice(idx + 1, 0, ...wrapped);
  }
  closest(sel) {
    let cur = this;
    while (cur) {
      if (sel === 'tr' && cur.tagName === 'TR') return cur;
      if (sel === 'button' && cur.tagName === 'BUTTON') return cur;
      cur = cur.parentNode;
    }
    return null;
  }
  setAttribute(k, v) { this.attributes.set(k, String(v)); }
  removeAttribute(k) { this.attributes.delete(k); }
  getAttribute(k) { return this.attributes.get(k) ?? null; }
  addEventListener(type, fn) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(fn);
  }
  querySelectorAll(sel) {
    const out = [];
    const match = node => {
      if (sel.startsWith('.')) return node.classList.contains(sel.slice(1));
      if (sel === '[data-section]') return Boolean(node.dataset.section);
      if (sel === 'input' || sel === 'canvas' || sel === 'select') return node.tagName === sel.toUpperCase();
      if (sel.startsWith('#')) return node.id === sel.slice(1);
      return false;
    };
    const walk = n => {
      for (const c of n.children ?? []) {
        if (match(c)) out.push(c);
        walk(c);
      }
    };
    walk(this);
    return out;
  }
  querySelector(sel) { return this.querySelectorAll(sel)[0] ?? null; }
  getContext() {
    return {
      setTransform() {}, clearRect() {}, beginPath() {}, arc() {}, fill() {}, stroke() {},
      moveTo() {}, lineTo() {}, quadraticCurveTo() {}, fillRect() {}, translate() {}, scale() {},
      setLineDash() {},
      createRadialGradient: () => ({ addColorStop() {} })
    };
  }
  getBoundingClientRect() { return {left:0, top:0, width:800, height:500}; }
  focus() {}
  scrollIntoView() {}
  showModal() {}
  close() {}
  click() {}
  setPointerCapture() {}
}

globalThis.Node = MockNode;
globalThis.CSS = { escape: s => String(s) };
globalThis.devicePixelRatio = 1;
globalThis.ResizeObserver = class { observe() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.fetch = async () => ({ ok: true, json: async () => [[0, 0]] });

const idMap = new Map();
const rootDoc = new MockNode('BODY');
const makeIds = ids => ids.forEach(id => {
  const n = new MockNode(id === 'region-globe' ? 'SECTION' : 'DIV');
  n.id = id;
  if (id === 'region-globe') {
    const canvas = new MockNode('CANVAS');
    const reg = new MockNode('DIV'); reg.className = 'regions';
    const det = new MockNode('DIV'); det.className = 'globe-detail';
    const capEl = new MockNode('P'); capEl.className = 'globe-caption';
    n.append(canvas, reg, det, capEl);
  }
  if (id === 'github-form') n.elements = {username: new MockNode('INPUT')};
  rootDoc.append(n);
});

const storeMap = new Map();
globalThis.localStorage = {
  getItem: k => storeMap.has(k) ? storeMap.get(k) : null,
  setItem: (k, v) => storeMap.set(k, String(v)),
  removeItem: k => storeMap.delete(k)
};

const winListeners = new Map();
globalThis.location = { hash: '', search: '', pathname: '/' };
globalThis.history = { replaceState() {} };
globalThis.window = {
  addEventListener: (t, fn) => {
    if (!winListeners.has(t)) winListeners.set(t, []);
    winListeners.get(t).push(fn);
  }
};
globalThis.document = {
  hidden: false,
  activeElement: null,
  getElementById: id => idMap.get(id) ?? null,
  createElement: tag => new MockNode(tag),
  createTextNode: text => new MockNode('#text', text),
  createDocumentFragment: () => new MockNode('#fragment'),
  querySelectorAll: sel => rootDoc.querySelectorAll(sel)
};

// 1. Validate Opportunity Atlas contract
const atlas = await mod('opportunity-atlas.js');
const atlasErrors = atlas.validateAtlasCatalog();
assert.deepEqual(atlasErrors, [], `Atlas contract failed: ${atlasErrors.join('; ')}`);
assert.equal(atlas.atlasTracks.length, 12);
assert.ok(atlas.atlasOpportunities.length >= 55);

// 2. Validate opportunities, organizations, and eventDetails contracts
const opp = await mod('opportunities.js');
const orgs = await mod('organizations.js');
const details = await mod('event-details.js');
const cap = await mod('capture.js');
const stor = await mod('storage.js');
const gpath = await mod('graph-path.js');

for (const key of opp.programs) {
  assert.ok(opp.programBriefs[key], `Missing programBrief for ${key}`);
  assert.ok(opp.programBriefs[key].strategy?.length > 15, `Missing strategy on programBrief ${key}`);
}
for (const h of opp.hackathons) {
  assert.ok(details.eventDetails[h.id], `Missing eventDetails for ${h.id}`);
  assert.ok(details.eventDetails[h.id].strategy?.length > 15, `Missing strategy on hackathon ${h.id}`);
}
assert.equal(opp.twitterLinkedinPrograms.length, 18);
for (const item of opp.twitterLinkedinPrograms) {
  assert.ok(item.checked, `Missing checked date on social #${item.order}`);
  assert.ok(item.strategy?.length > 15, `Missing strategy on social #${item.order}`);
  if (item.verified !== false) {
    assert.ok(item.sources?.length >= 1, `Missing sources on verified social #${item.order}`);
    for (const s of item.sources) assert.match(s.url, /^https:\/\//);
  }
}
assert.equal(opp.nicheProPrograms.length, 16);
for (const item of opp.nicheProPrograms) {
  assert.ok(item.checked && item.sources?.length >= 1, `Missing evidence on niche ${item.id}`);
  assert.ok(item.strategy?.length > 15, `Missing strategy on niche ${item.id}`);
  for (const s of item.sources) assert.match(s.url, /^https:\/\//);
}
for (const item of atlas.atlasOpportunities) {
  assert.ok(item.checked && item.sources?.length >= 1, `Missing evidence on atlas ${item.id}`);
  assert.ok(item.playbook?.length > 15, `Missing playbook on atlas ${item.id}`);
}
assert.ok(opp.bugBountyStrategies.length >= 2 && opp.bugBountyStrategies.every(b => b.strategy?.length > 15));
assert.ok(opp.studyStrategies.length >= 2 && opp.studyStrategies.every(s => s.strategy?.length > 15));
assert.equal(opp.researchCollaborations.length, 2);
assert.ok(opp.researchCollaborations.every(c => c.collaborator && c.country === 'France' && c.strategy?.length > 15));
assert.equal(opp.isValidIsoDate('2026-02-30'), false);
assert.equal(opp.isValidIsoDate('2026-12-09'), true);
assert.equal(opp.displayDate('2026-02-30'), '2026-02-30');
assert.equal(opp.formatCountdown('not-a-date'), '');

// Verify live localStorage collab & custom items propagate into storage.readState() dynamically
localStorage.setItem('dayboard-opportunities-local-v1', JSON.stringify({
  collabDetails:{'collab-mathilde':{paperTitle:'Agent Verifiers Survey',venue:'NeurIPS Workshop',deadline:'2027-02-01',url:'https://arxiv.org/'}},
  customHackathons:[{id:'custom-h1',title:'Custom Test Hack',platform:'Devpost',submit:'2027-02-15'}]
}));
const dynamicMapState = stor.readState();
assert.ok(dynamicMapState.groups.find(g => g.id === 'collab-mathilde')?.evidence?.summary.includes('Agent Verifiers Survey'));
assert.ok(dynamicMapState.groups.find(g => g.id === 'collab-mathilde')?.evidence?.verified === true);
assert.ok(dynamicMapState.groups.some(g => g.id === 'custom-h1'));
localStorage.removeItem('dayboard-opportunities-local-v1');
assert.equal(orgs.programOrganizations.filter(x => x.program === 'MLH Fellowship').length, 6);
assert.equal(orgs.programOrganizations.filter(x => x.program === 'Outreachy').length, 11);

// 3. Validate storage.js fresh + legacy migration + Atlas & evidence nodes
const fresh = stor.defaultState();
for (const root of ['radar','hackathons','open-source','bug-bounty','study','twitter-linkedin','niche-pro','atlas','inbox']) {
  assert.ok(fresh.groups.some(g => g.id === root), `Missing root ${root}`);
}
for (const track of atlas.atlasTracks) {
  assert.ok(fresh.groups.some(g => g.id === 'atlas-track-' + track.id), `Missing track ${track.id}`);
}
assert.ok(fresh.groups.find(g => g.id === 'niche-mlh-spring-2027')?.evidence?.sources?.length >= 1);
assert.ok(fresh.groups.find(g => g.id === 'atlas-cern-summer')?.evidence?.sources?.length >= 1);
assert.ok(fresh.groups.find(g => g.id === 'social-15')?.evidence?.sources?.length >= 1);
assert.ok(fresh.groups.find(g => g.id === 'neo4j')?.evidence?.sources?.length >= 1);
localStorage.setItem('dayboard-opportunity-map-v1', 'null');
assert.ok(stor.readState().groups.length > 100);
localStorage.setItem('dayboard-opportunity-map-v1', JSON.stringify({groups:[{id:'hackathons',title:'Hackathons',parent:'root'}]}));
const migrated = stor.readState();
assert.ok(migrated.groups.some(g => g.id === 'atlas-cern-summer'));

// 4. Validate capture.js invariants
assert.equal(cap.normalize(undefined), '');
assert.ok(cap.makeGraph({}).nodes.has('root'));
assert.equal(cap.planCapture(null, null).entries.length, 0);
assert.deepEqual(cap.getRelations({refs:{root:[null,{target:'missing'}]}}, cap.makeGraph({})), [{from:'root',to:null,label:'',kind:'related'}]);
const plan = cap.planCapture([
  'Review report',
  'Test build',
  '  [[Review report]]',
  'Apply CERN Summer Student Programme',
  'Apply Tiny Tapeout',
  'Apply Emergent Ventures'
].join('\n'), fresh);
assert.equal(plan.entries.length, 5);
const testBuild = plan.entries.find(e => e.task.title === 'Test build');
assert.ok(plan.draft.refs[testBuild.id]?.length === 1);
assert.equal(plan.entries.find(e => e.task.title === 'Apply Tiny Tapeout').parent, 'atlas-track-hardware-silicon');

const linkOnly = cap.planCapture('[[Review report]]', fresh, 'atlas');
assert.equal(linkOnly.linksAdded, 1);

// 4b. Validate graph-path.js (Dijkstra shortest-path algorithm)
const freshGraph = cap.makeGraph(fresh);
const freshRelations = cap.getRelations(fresh, freshGraph);
assert.equal(gpath.dijkstraShortestPath(freshGraph, freshRelations, 'niche-spar', 'missing-node').found, false);
const aiPath = gpath.dijkstraShortestPath(freshGraph, freshRelations, 'niche-spar', 'niche-anthropic-fellows');
assert.equal(aiPath.found, true);
assert.deepEqual(aiPath.path, ['niche-spar', 'niche-mats', 'niche-anthropic-fellows']);
assert.equal(aiPath.hops, 2);
const btcPath = gpath.dijkstraShortestPath(freshGraph, freshRelations, 'social-4', 'niche-opensats');
assert.equal(btcPath.found, true);
assert.deepEqual(btcPath.path, ['social-4', 'social-17', 'niche-opensats']);
const frenchCollabPath = gpath.dijkstraShortestPath(freshGraph, freshRelations, 'collab-mathilde', 'atlas-neurips-aid');
assert.equal(frenchCollabPath.found, true);
assert.deepEqual(frenchCollabPath.path, ['collab-mathilde', 'atlas-neurips-aid']);
const hopsPath = gpath.dijkstraShortestPath(freshGraph, freshRelations, 'social-4', 'niche-opensats', {mode: 'hops'});
assert.equal(hopsPath.totalCost, hopsPath.hops);
// Completed prerequisite reduces total Dijkstra effort cost
const doneState = structuredClone(fresh);
doneState.tasks.push({id:'t-a',title:'Branch A',project:'Inbox',due:'',done:true,note:''});
doneState.tasks.push({id:'t-b',title:'Branch B',project:'Inbox',due:'',done:false,note:''});
doneState.tasks.push({id:'t-goal',title:'Goal Node',project:'Inbox',due:'',done:false,note:''});
doneState.parents['t-a'] = 'inbox';
doneState.parents['t-b'] = 'inbox';
doneState.parents['t-goal'] = 'radar';
doneState.refs['t-a'] = [{target:'t-goal',kind:'related',label:'Goal'}];
doneState.refs['t-b'] = [{target:'t-goal',kind:'related',label:'Goal'}];
const doneGraph = cap.makeGraph(doneState);
const doneRels = cap.getRelations(doneState, doneGraph);
const viaDone = gpath.dijkstraShortestPath(doneGraph, doneRels, 'inbox', 't-goal');
assert.deepEqual(viaDone.path, ['inbox', 't-a', 't-goal']);
assert.ok(gpath.recommendNextTargets(freshGraph, freshRelations, 'social-4', 3).length >= 1);

// 4b. Repo ↔ hackathon mapping, README claims and precise countdowns
const rmap = await mod('repo-map.js');
assert.deepEqual(rmap.extractClaims('# X\n> Built for **EY Techathon 7.0** (Unstop).\nSubmitted to the Flip the Switch Hackathon (Nov 4–7)'), ['EY Techathon 7.0', 'Flip the Switch Hackathon']);
const fakeCatalog = [
  {id:'ey-techathon', title:'EY Techathon 7.0 · AI for a Billion Voices', platform:'Unstop', submit:'2099-01-17'},
  {id:'iqoo', title:'iQOO Builders Cup · India Edition', platform:'Reskilll', submit:'2099-01-01'},
  {id:'shakti', title:'Hack ShaktiDB', platform:'IITM', submit:'2000-01-01'}
];
const mapped = rmap.mapReposToHackathons([
  {name:'voice-agent', description:'', claims:['EY Techathon 7.0'], pushed:'2026-12-12T00:00:00Z'},
  {name:'HACK-SHAKTIDB', description:'', claims:[], pushed:'2026-12-10T00:00:00Z'},
  {name:'Kiroween', description:'', claims:[], pushed:'2026-11-03T00:00:00Z'},
  {name:'linux', fork:true}
], fakeCatalog, Date.parse('2026-12-12T00:00:00Z'));
assert.equal(mapped.rows.find(r => r.id === 'ey-techathon').state, 'started');
assert.equal(mapped.rows.find(r => r.id === 'iqoo').state, 'not-started');
assert.equal(mapped.rows.find(r => r.id === 'shakti').repos[0].name, 'HACK-SHAKTIDB');
assert.equal(mapped.forks.length, 1);
assert.ok(rmap.newRepoUrl(fakeCatalog[1]).startsWith('https://github.com/new?name=iQOO-Builders-Cup'));
const snap = await mod('repo-snapshot.js');
assert.ok(snap.repoSnapshot.repos.length > 0 && snap.repoSnapshot.repos.every(r => r.name && 'claims' in r));
const agentJson = JSON.parse(await fs.readFile(path.join(dist, 'agent.json'), 'utf8'));
assert.ok(agentJson.hackathons.some(h => h.id === 'ey-techathon') && agentJson.hackathons.some(h => h.id === 'iqoo'));
assert.ok(!JSON.stringify(agentJson).includes('@gmail.com'), 'agent.json must not contain email addresses');
const cc = await mod('command-center.js');
assert.equal(cc.preciseCountdown('2026-12-13T00:00:05Z', Date.parse('2026-12-12T00:00:00Z')), '1d 00:00:05 left');
assert.equal(cc.preciseCountdown('2026-12-12T00:00:00Z', Date.parse('2026-12-12T00:00:01Z')), 'Deadline passed');

// 5. Seed corrupt/legacy localStorage and execute dashboard.js across all routes & interactions
localStorage.setItem('dayboard-opportunities-local-v1', JSON.stringify({focusIds:null,organizations:[{program:'Google Summer of Code',values:null}]}));
makeIds(['navigation','topics','content','next','next-name','next-date','hero-metrics','export-json','github','github-form','github-open','github-cancel','region-globe','live-clock']);
await mod('dashboard.js');
assert.equal(idMap.get('hero-metrics').children.length, 4);

const routes = [
  '#radar',
  '#hackathons',
  '#hackathons/neo4j',
  '#open-source',
  '#open-source/program-0/aossie',
  '#open-source/program-1/history',
  '#open-source/program-2',
  '#open-source/program-3',
  '#bug-bounty',
  '#study',
  '#twitter-linkedin',
  '#niche-pro',
  '#atlas',
  ...atlas.atlasTracks.map(t => '#atlas/' + t.id),
  '#map',
  '#agent',
  '#repos',
  '#accounts',
  '#social',
  '#research'
];
for (const hash of routes) {
  globalThis.location.hash = hash;
  for (const fn of winListeners.get('hashchange') ?? []) fn();
  const content = idMap.get('content');
  assert.ok(content.children.length > 0, `Empty content for ${hash}`);
  if (hash === '#map') {
    assert.ok(idMap.get('nodes').children.length > 100, 'Embedded map nodes failed to render');
    const capText = idMap.get('capture-text');
    capText.value = 'Embedded map task under Atlas';
    for (const fn of idMap.get('capture-form').listeners.get('submit') ?? []) fn({preventDefault() {}});
  } else {
    const firstPin = content.querySelector('.pin-btn');
    if (firstPin?.listeners.get('click')?.length) firstPin.listeners.get('click')[0]();
    if (hash === '#atlas') {
      const deadlinePreset = content.querySelectorAll('.preset-pill')[1];
      if (deadlinePreset?.listeners.get('click')?.length) deadlinePreset.listeners.get('click')[0]();
      const firstMapBtn = content.querySelector('.map-push-btn');
      if (firstMapBtn?.listeners.get('click')?.length) firstMapBtn.listeners.get('click')[0]();
    }
    const firstToggle = content.querySelector('.event-toggle');
    if (firstToggle?.listeners.get('click')?.length) firstToggle.listeners.get('click')[0]();
    const viewSwitch = content.querySelector('.view-switch');
    const tableBtn = viewSwitch?.children?.[1];
    if (tableBtn?.listeners.get('click')?.length) {
      tableBtn.listeners.get('click')[0]();
      const cardsBtn = content.querySelector('.view-switch')?.children?.[0];
      if (cardsBtn?.listeners.get('click')?.length) cardsBtn.listeners.get('click')[0]();
    }
  }
}
assert.ok(stor.readState().tasks.some(t => t.sourceUid), 'Map push from Atlas did not save task');

// Test Radar quick-add with URL in slot 2
globalThis.location.hash = '#radar';
for (const fn of winListeners.get('hashchange') ?? []) fn();
const quickForm = idMap.get('content').querySelector('.quick-add');
const quickInput = quickForm?.querySelector('input');
quickInput.value = 'Verify new opportunity | https://example.com';
for (const fn of quickForm.listeners.get('submit') ?? []) fn({preventDefault() {}});
assert.ok(JSON.parse(localStorage.getItem('dayboard-opportunities-local-v1')).twitterLinkedin.some(x => x.title === 'Verify new opportunity'));

// 6. Execute standalone map.js mount
idMap.clear();
winListeners.clear();
rootDoc.children = [];
makeIds(['viewport','nodes','wires','capture','capture-text','tree','inspector','message','storage','collapse','focus','open-capture','close-capture','capture-error','route','capture-form','search','fit','in','out']);
const {mountMap} = await mod('map.js');
mountMap(document);
assert.ok(idMap.get('tree').children.length > 0);
assert.ok(idMap.get('nodes').children.length > 100);
const pathBar = rootDoc.querySelector('.pathfinder-bar');
assert.ok(pathBar, 'Missing Dijkstra pathfinder bar in map.js');
const pathSelects = pathBar.querySelectorAll('select');
pathSelects[0].value = 'niche-spar';
pathSelects[1].value = 'niche-anthropic-fellows';
pathBar.querySelector('.path-run').listeners.get('click')[0]();
assert.ok(pathBar.querySelector('.path-stat')?.textContent.includes('2 hops'), 'Dijkstra path summary missing expected 2 hops');
assert.equal(rootDoc.querySelectorAll('.path-node').length, 3);

// 7. Verify index.html & map.html local asset references and nav sections
const indexHtml = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
for (const section of ['radar','hackathons','open-source','bug-bounty','study','twitter-linkedin','niche-pro','atlas','map','agent','repos','accounts','social','research']) {
  assert.ok(indexHtml.includes(`data-section="${section}"`), `Missing nav link for ${section}`);
}
for (const htmlFile of ['index.html', 'map.html']) {
  const html = await fs.readFile(path.join(dist, htmlFile), 'utf8');
  for (const m of html.matchAll(/(?:src|href)="\.?\/?([^"#?]+)"/g)) {
    const target = m[1];
    if (/^https?:/.test(target) || target === '' || target === './') continue;
    await fs.stat(path.join(dist, target));
  }
}

console.log('REPO VERIFICATION PASSED:', {
  atlasTracks: atlas.atlasTracks.length,
  atlasOpportunities: atlas.atlasOpportunities.length,
  routesTested: routes.length,
  mapNodesRendered: idMap.get('nodes').children.length,
  orgs: orgs.programOrganizations.length,
  hackathons: opp.hackathons.length
});
process.exit(0);
