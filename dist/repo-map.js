// Maps GitHub repositories to hackathons using the repo name, description and README.
// Pure functions only: used by the dashboard, the daily GitHub Action and the tests.

export const GITHUB_OWNER = 'victrvondoom';

// Extra names each tracked hackathon goes by in repo names and READMEs.
export const hackathonAliases = {
  neo4j:['relate by neo4j','neo4j hackathon','relate-by-neo4j','neo4js'],
  qnx:['qnx global','qnx buildathon','qnx hack','qnx-twig','qnx twig'],
  'silicon-valley':['silicon valley buildathon','silicon-valley-buildathon'],
  hetic:['hetic','ai agents for founders'],
  arbiter:['arbiter hacks','arbiter-hacks'],
  codegeist:['codegeist','context court','contextcourt'],
  slay:['slay hacks','slayy hacks'],
  'agentic-web':['open agentic web','agentic web challenge','cognizant agenticweb'],
  twilio:['twilio voice ai','twilio hackathon','twilio'],
  hackout:['hackout'],
  adaptive:['adaptive intelligence challenge','adaptation challenge','adaptation-challenge'],
  aicd:['aicd global','ai community days'],
  climate:['climate tech incubator'],
  hackz:['hackz','hackz26'],
  zeai:['zeai','made in india hackathon'],
  shakti:['hack shaktidb','shaktidb','hack-shaktidb'],
  aadhaar:['aadhaar vc','id athon','idathon','id-aathar','id aathar'],
  pcbway:['pcbway'],
  cyberpeace:['cyberpeace'],
  'tn-police':['tn police hackathon','tamil nadu police hackathon'],
  contextcon:['contextcon','remember everything'],
  iqoo:['iqoo','builders cup'],
  'ey-techathon':['ey techathon','techathon 7','ai for a billion voices']
};

export const normalizeText = value => String(value ?? '')
  .normalize('NFKC')
  .toLowerCase()
  .replace(/[’'`]/g,'')
  .replace(/[^\p{L}\p{N}]+/gu,' ')
  .trim();

const claimPatterns = [
  /built\s+(?:for|during)\s+(?:the\s+)?\**\[?((?:[^*\]\n.(]|\.(?=\d)){4,90})/i,
  /(?:submitted|submission)\s+(?:to|for)\s+(?:the\s+)?\**\[?((?:[^*\]\n.(]|\.(?=\d)){4,90})/i,
  /hackathon\s*:\**\s*\[?((?:[^*\]\n(]){4,90})/i,
  /written\s+during\s+\**((?:[^*\n.(]|\.(?=\d)){4,90})/i,
  /official\s+submission\**\s*:?\s*(?:built\s+for\s+)?(?:the\s+)?\**((?:[^*\n.(]|\.(?=\d)){4,90})/i
];

// Pulls the phrases a README uses to say which hackathon it was built for.
export function extractClaims(text = '') {
  const found = [];
  for (const line of String(text).split(/\r?\n/).slice(0,400)) {
    for (const pattern of claimPatterns) {
      const match = line.match(pattern);
      if (!match) continue;
      const claim = match[1].replace(/[*_`#>]/g,'').replace(/\s+/g,' ').trim().replace(/[,:;\-–—]+$/,'').trim();
      if (claim.length >= 4 && !found.some(item => item.toLowerCase() === claim.toLowerCase())) found.push(claim);
    }
    if (found.length >= 4) break;
  }
  return found;
}

function aliasesFor(event) {
  return [event.title.split('·')[0], ...(hackathonAliases[event.id] ?? [])]
    .map(normalizeText)
    .filter(alias => alias.length >= 4);
}

const containsPhrase = (haystack, phrase) => (' ' + haystack + ' ').includes(' ' + phrase + ' ');

// Returns the best matching hackathon id for a repo, plus how strong the evidence is.
export function matchRepo(repo, catalog) {
  const nameText = normalizeText(repo.name.replace(/[-_]+/g,' '));
  const readmeText = normalizeText([repo.description, ...(repo.claims ?? []), repo.readme ?? ''].join(' '));
  let best = null;
  for (const event of catalog) {
    for (const alias of aliasesFor(event)) {
      let score = 0;
      let source = '';
      if (containsPhrase(nameText, alias)) { score = 3; source = 'repo name'; }
      else if ((repo.claims ?? []).some(claim => containsPhrase(normalizeText(claim), alias))) { score = 3; source = 'README “built for” line'; }
      else if (containsPhrase(readmeText, alias)) { score = alias.split(' ').length >= 2 ? 2 : 1; source = 'README / description'; }
      if (score && (!best || score > best.score)) best = {id:event.id, score, source, alias};
    }
  }
  return best;
}

const toTime = value => {
  if (!value) return Infinity;
  const parsed = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(value) ? value + 'T23:59:59+05:30' : value);
  return Number.isFinite(parsed) ? parsed : Infinity;
};

// Builds the full picture: which hackathons have a repo, which do not, and which repos are for hackathons not tracked yet.
export function mapReposToHackathons(repos = [], catalog = [], now = Date.now()) {
  const own = repos.filter(repo => !repo.fork);
  const byHackathon = new Map(catalog.map(event => [event.id, []]));
  const untracked = [];
  const other = [];
  for (const repo of own) {
    const match = matchRepo(repo, catalog);
    if (match && match.score >= 2) byHackathon.get(match.id).push({...repo, evidence:match.source});
    else if ((repo.claims ?? []).length || /hack|buildathon|challenge|sprint|jam|cup|athon/i.test(repo.name + ' ' + (repo.description ?? ''))) {
      untracked.push({...repo, guess:(repo.claims ?? [])[0] ?? repo.name.replace(/[-_]+/g,' ').trim()});
    }
    else other.push(repo);
  }
  const rows = catalog.map(event => {
    const linked = (byHackathon.get(event.id) ?? []).sort((a,b) => String(b.pushed ?? '').localeCompare(String(a.pushed ?? '')));
    const deadline = event.submit ?? event.apply ?? event.reported ?? null;
    const ts = toTime(deadline);
    const open = ts >= now;
    const state = linked.length ? 'started' : open ? 'not-started' : 'missed';
    return {id:event.id, title:event.title, platform:event.platform, source:event.source, deadline, ts, open, state, repos:linked};
  });
  rows.sort((a,b) => ({'not-started':0, started:1, missed:2}[a.state] - {'not-started':0, started:1, missed:2}[b.state]) || a.ts - b.ts);
  return {rows, untracked, other, forks:repos.filter(repo => repo.fork)};
}

// Prefilled "new repository" link so a new project is mapped automatically from day one.
export function newRepoUrl(event) {
  const slug = event.title.split('·')[0].replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);
  const params = new URLSearchParams({name:slug, description:'Built for ' + event.title, visibility:'public'});
  return 'https://github.com/new?' + params.toString();
}

export function readmeStarter(event) {
  return [
    '# ' + event.title.split('·')[0].trim() + ' project',
    '',
    '> Built for **' + event.title + '** (' + (event.platform ?? 'organizer') + ').',
    '> Deadline: ' + (event.submit ?? event.apply ?? 'see the official page') + ' · Official page: ' + (event.source ?? ''),
    '',
    '## What it does',
    '',
    '## How to run it',
    ''
  ].join('\n');
}
