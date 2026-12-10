import {hackathons,programs,twitterLinkedinPrograms,nicheProPrograms,researchCollaborations} from './opportunities.js';
import {eventDetails} from './event-details.js';
import {atlasTracks,atlasOpportunities} from './opportunity-atlas.js';
import {featuredOrganizations} from './organizations.js';
import {sobData} from './sob-data.js';
import {sobRoute} from './sob-tracker.js';

const stateKey = 'dayboard-opportunity-map-v1';
const dashboardStorageKey = 'dayboard-opportunities-local-v1';
function readDashboardWorkspace() {
  try {
    const parsed = JSON.parse(localStorage.getItem(dashboardStorageKey) ?? '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}
const roots = [
  ['radar','Catch-up radar','radar'],
  ['hackathons','Hackathons','hackathons'],
  ['open-source','Open source contributions','open-source'],
  ['bug-bounty','Bug bounty','bug-bounty'],
  ['study','DSA & college academics','study'],
  ['twitter-linkedin','Twitter / LinkedIn programs','twitter-linkedin'],
  ['niche-pro','Niche & pro programs','niche-pro'],
  ['atlas','Opportunity atlas','atlas'],
  ['inbox','Inbox',null]
];
const platforms = [...new Set(hackathons.map(event => event.platform))];

function organizationNodes() {
  const featured = featuredOrganizations.flatMap(org => {
    const programIndex = programs.indexOf(org.program);
    const base = './#open-source/program-' + programIndex + '/' + org.id;
    const project = 'Open source contributions';
    return [
      {id:org.id,title:org.name,parent:'program-' + programIndex,project,url:base},
      {id:org.id + '-project',title:org.project,parent:org.id,project,url:base + '/project'},
      {id:org.id + '-contributors',title:'Contributor cases and PRs',parent:org.id + '-project',project,url:base + '/contributors'},
      {id:org.id + '-mentors',title:'Historical mentor assignments',parent:org.id + '-project',project,url:base + '/maintainers'},
      {id:org.id + '-resources',title:'Organization research',parent:org.id,project,url:base + '/organization'},
      {id:org.id + '-actions',title:'Contribution plan',parent:org.id,project,url:base + '/actions'},
      ...org.mentors.map(mentor=>({id:org.id + '-' + mentor.id,title:mentor.name,parent:org.id + '-mentors',project,url:base + '/maintainers'}))
    ];
  });
  const project = 'Open source contributions';
  const nameById = new Map(sobData.organizations.map(org=>[org.id,org.name]));
  return [...featured,
    {id:'sob-history',title:'Summer of Bitcoin tracker',parent:'program-1',project,url:'./'+sobRoute},
    ...sobData.followups.map(({org})=>({id:'sob-'+org,title:nameById.get(org),parent:'sob-history',project,url:'./'+sobRoute+'/'+org}))
  ];
}

function atlasNodes() {
  return [
    ...atlasTracks.map(track => ({
      id:'atlas-track-' + track.id,title:track.name,parent:'atlas',project:'Opportunity atlas',url:'./#atlas/' + track.id,
      evidence:{type:'Track',summary:track.summary,sources:[]}
    })),
    ...atlasOpportunities.map(item => ({
      id:'atlas-' + item.id,title:item.title,parent:'atlas-track-' + item.track,project:'Opportunity atlas',url:'./#atlas/' + item.track,
      evidence:{
        type:item.benefitType,
        reward:item.reward,
        cadence:item.deadline ? 'Target: ' + item.deadline : item.cadence,
        eligibility:(item.eligibility ?? []).join(' · '),
        summary:item.playbook,
        checked:item.checked || '',
        sources:[{label:item.url.replace(/^https?:\/\/(?:www\.)?/,'').replace(/\/$/,''),url:item.url}]
      }
    }))
  ];
}

function builtInGroups() {
  const groups = roots.map(([id,title,section]) => ({
    id,title,parent:'root',project:title,url:section ? './#' + section : undefined
  }));
  for (const [index,platform] of platforms.entries()) {
    const id = 'platform-' + index;
    groups.push({id,title:platform,parent:'hackathons',project:'Hackathons',url:'./#hackathons'});
    for (const event of hackathons.filter(row => row.platform === platform)) {
      const details = eventDetails[event.id];
      groups.push({
        id:event.id,title:event.title,parent:id,project:'Hackathons',url:'./#hackathons/' + event.id,
        evidence:{
          type:event.platform + ' hackathon',
          reward:details?.pool ?? 'See event page',
          cadence:event.apply || event.submit || event.reported || 'Verify schedule',
          summary:[event.note || (details?.tracks?.join(' · ') ?? ''),details?.strategy ? 'Strategy: ' + details.strategy : ''].filter(Boolean).join('\n'),
          sources:[
            ...(event.source ? [{label:event.platform + ' listing',url:event.source}] : []),
            ...(details?.links ?? [])
          ]
        }
      });
    }
  }
  for (const [index,title] of programs.entries()) {
    groups.push({id:'program-' + index,title,parent:'open-source',project:'Open source contributions',url:'./#open-source/program-' + index});
  }
  const localWork = readDashboardWorkspace();
  const collabDetails = localWork.collabDetails && typeof localWork.collabDetails === 'object' ? localWork.collabDetails : {};
  groups.push({id:'juspay',title:'Juspay',parent:'bug-bounty',project:'Bug bounty',url:'./#bug-bounty',evidence:{type:'Vulnerability Disclosure Program',summary:'Focus on non-destructive authorization boundaries (IDOR/BOLA, webhook signature validation, callback state skips) within in-scope Juspay / HyperPG assets.',sources:[{label:'Official policy',url:'https://juspay.io/vulnerability-disclosure-policy'}]}},
    {id:'dsa',title:'DSA preparation',parent:'study',project:'DSA & college academics',url:'./#study/study-0',evidence:{type:'Study strategy',summary:'3×90m timed pattern blocks + 1×5h weekend virtual regional set; convert into ICPC, Meta Hacker Cup, and WorldQuant BRAIN.'}},
    {id:'academics',title:'College academics',parent:'study',project:'DSA & college academics',url:'./#study/study-1',evidence:{type:'Academic alignment',summary:'Reserve 10–15h/wk (Dec–Feb) and align OS/Systems/Security/ML coursework with LFX, SHAKTI, Patch Rewards & SPAR/MATS.'}},
    {id:'research-collabs',title:'Research collaborations (France)',parent:'study',project:'DSA & college academics',url:'./#study/research-collabs',evidence:{type:'Research Track',summary:'Co-authored research papers with Mathilde and Sophia (France); pair paper outputs with conference travel grants & EU summer research fellowships.'}},
    ...researchCollaborations.map(collab => {
      const saved = collabDetails[collab.id] && typeof collabDetails[collab.id] === 'object' ? collabDetails[collab.id] : {};
      const paperTitle = saved.paperTitle || collab.paperTitle;
      const venue = saved.venue || collab.venue;
      const deadline = saved.deadline ? 'Target: ' + saved.deadline : venue;
      return {
        id:collab.id,title:collab.title,parent:'research-collabs',project:'DSA & college academics',url:'./#study/research-collabs',
        evidence:{
          type:'Research Collaboration · ' + collab.country,
          cadence:deadline,
          summary:[paperTitle,saved.notes,'Strategy: ' + collab.strategy].filter(Boolean).join('\n'),
          checked:collab.checked,
          verified:Boolean(saved.paperTitle),
          sources:saved.url ? [{label:saved.paperTitle || 'Shared workspace',url:saved.url}] : []
        }
      };
    }));
  for (const item of Array.isArray(localWork.customHackathons) ? localWork.customHackathons : []) {
    if (!item?.id || !item?.title) continue;
    groups.push({id:item.id,title:item.title,parent:'hackathons',project:'Hackathons',url:'./#hackathons/' + item.id,evidence:{type:(item.platform || 'Custom') + ' hackathon',cadence:item.submit || 'Verify schedule',summary:item.note || '',sources:item.source ? [{label:item.platform || 'Listing',url:item.source}] : []}});
  }
  for (const [idx,item] of (Array.isArray(localWork.twitterLinkedin) ? localWork.twitterLinkedin : []).entries()) {
    if (!item?.title) continue;
    const id = item.id || ('custom-social-' + idx);
    groups.push({id,title:item.title,parent:'twitter-linkedin',project:'Twitter / LinkedIn programs',url:'./#twitter-linkedin',evidence:{type:item.category || 'Custom item',cadence:item.deadline ? 'Deadline: ' + item.deadline : 'Rolling',summary:item.notes || '',verified:Boolean(item.url),sources:item.url ? [{label:item.urlLabel || item.url,url:item.url}] : []}});
  }
  for (const item of Array.isArray(localWork.nichePro) ? localWork.nichePro : []) {
    if (!item?.id || !item?.title) continue;
    groups.push({id:'niche-' + item.id,title:item.title,parent:'niche-pro',project:'Niche & pro programs',url:'./#niche-pro',evidence:{type:item.domain || 'Custom',reward:item.funding || '',cadence:item.deadline ? 'Deadline: ' + item.deadline : 'Rolling',summary:item.strategy || '',sources:item.url ? [{label:item.url,url:item.url}] : []}});
  }
  for (const item of Array.isArray(localWork.atlasCustom) ? localWork.atlasCustom : []) {
    if (!item?.id || !item?.title) continue;
    groups.push({id:'atlas-' + item.id,title:item.title,parent:'atlas-track-' + (item.track || 'research-labs'),project:'Opportunity atlas',url:'./#atlas/' + (item.track || 'research-labs'),evidence:{type:'Custom Atlas entry',reward:item.reward || '',cadence:item.deadline ? 'Target: ' + item.deadline : (item.cadence || 'Rolling'),summary:item.playbook || '',sources:item.url ? [{label:item.url,url:item.url}] : []}});
  }
  groups.push(...twitterLinkedinPrograms.map(item => ({
    id:'social-' + item.order,title:item.title,parent:'twitter-linkedin',project:'Twitter / LinkedIn programs',url:'./#twitter-linkedin',
    evidence:{
      type:item.category,
      cadence:item.deadline ? 'Deadline: ' + item.deadline : 'Rolling / check portal',
      summary:[item.notes,item.strategy ? 'Strategy: ' + item.strategy : ''].filter(Boolean).join('\n'),
      checked:item.checked,
      verified:item.verified !== false,
      sources:item.sources ?? (item.url ? [{label:item.urlLabel ?? item.url,url:item.url}] : [])
    }
  })));
  groups.push(...nicheProPrograms.map(item => ({
    id:'niche-' + item.id,title:item.title,parent:'niche-pro',project:'Niche & pro programs',url:'./#niche-pro',
    evidence:{
      type:item.domain,
      reward:item.funding,
      cadence:item.deadline ? 'Deadline: ' + item.deadline : 'Rolling / cycle-based',
      summary:item.strategy,
      checked:item.checked,
      verified:true,
      sources:item.sources ?? (item.url ? [{label:item.url,url:item.url}] : [])
    }
  })));
  groups.push(...atlasNodes());
  groups.push(...organizationNodes());
  return groups;
}

function builtInRefs() {
  return {
    'social-8': [{label:'AWS Builder Center full account',target:'social-9',kind:'after'}],
    'atlas-aws-community-builders': [{label:'Amplify Your Ideas Hackathon (AWS)',target:'social-8',kind:'after'}],
    'atlas-aws-activate': [{label:'AWS Community Builders',target:'atlas-aws-community-builders',kind:'after'}],
    'atlas-nvidia-inception': [{label:'AWS Activate',target:'atlas-aws-activate',kind:'related'}],
    'atlas-github-campus-experts': [{label:'GitHub Student Developer Pack',target:'atlas-github-student-pack',kind:'after'}],
    'atlas-vercel-oss': [{label:'GitHub Student Developer Pack',target:'atlas-github-student-pack',kind:'related'}],
    'social-17': [{label:'Bitshala programs',target:'social-4',kind:'after'}],
    'niche-opensats': [{label:'BOSS Challenge · Chaincode Bitcoin',target:'social-17',kind:'after'}],
    'program-1': [{label:'BOSS Challenge · Chaincode Bitcoin',target:'social-17',kind:'after'}],
    'niche-mats': [{label:'SPAR (Supervised Program for Alignment Research)',target:'niche-spar',kind:'after'}],
    'niche-anthropic-fellows': [{label:'MATS (ML Alignment Theory Scholars)',target:'niche-mats',kind:'after'}],
    'social-18': [{label:'SPAR (Supervised Program for Alignment Research)',target:'niche-spar',kind:'related'}],
    'atlas-icpc': [{label:'DSA preparation',target:'dsa',kind:'after'}],
    'atlas-meta-hacker-cup': [{label:'DSA preparation',target:'dsa',kind:'after'}],
    'atlas-worldquant-iqc': [{label:'DSA preparation',target:'dsa',kind:'after'}],
    'atlas-lfx-kernel-systems': [{label:'Mesa, Blowhorn, Meshery, Layer5, Solana Foundation',target:'social-3',kind:'after'}],
    'atlas-kubecon-cfp': [{label:'Mesa, Blowhorn, Meshery, Layer5, Solana Foundation',target:'social-3',kind:'after'}],
    'atlas-cncf-dankohn-travel': [{label:'KubeCon + CloudNativeCon CFP (CNCF)',target:'atlas-kubecon-cfp',kind:'after'}],
    'niche-superteam-earn': [{label:'Mesa, Blowhorn, Meshery, Layer5, Solana Foundation',target:'social-3',kind:'related'}],
    'niche-google-patch-rewards': [{label:'picoCTF (CyLab Security Academy)',target:'atlas-picoctf',kind:'after'}],
    'atlas-blackhat-scholarship': [{label:'picoCTF (CyLab Security Academy)',target:'atlas-picoctf',kind:'after'}],
    'atlas-cantina-audits': [{label:'Sherlock Audit Contests',target:'atlas-sherlock-audits',kind:'related'}],
    'atlas-shakti-riscv': [{label:'SHAKTI BSV (Bluespec RISC-V)',target:'social-15',kind:'related'}],
    'atlas-tiny-tapeout': [{label:'Shakti Processor (IIT Madras / RISE)',target:'atlas-shakti-riscv',kind:'related'}],
    'atlas-llvm-foundation': [{label:'Google Summer of Code',target:'program-0',kind:'related'}],
    'atlas-julia-jsoc': [{label:'Google Summer of Code',target:'program-0',kind:'related'}],
    'atlas-c4gt-dmp': [{label:'Google Summer of Code',target:'program-0',kind:'related'}],
    'niche-mlh-spring-2027': [{label:'MLH Fellowship',target:'program-2',kind:'related'}],
    'atlas-usenix-grants': [{label:'Hive Forensics (AI Agents / Knolo)',target:'social-12',kind:'related'},{label:'Research Paper Collaboration · Sophia (France)',target:'collab-sophia',kind:'related'}],
    'atlas-neurips-aid': [{label:'Research Paper Collaboration · Mathilde (France)',target:'collab-mathilde',kind:'related'},{label:'Research Paper Collaboration · Sophia (France)',target:'collab-sophia',kind:'related'}],
    'atlas-eth-ssrf': [{label:'Research Paper Collaboration · Mathilde (France)',target:'collab-mathilde',kind:'related'}],
    'atlas-summer-epfl': [{label:'Research Paper Collaboration · Sophia (France)',target:'collab-sophia',kind:'related'}],
    'atlas-y-combinator-spring-2027': [{label:'gradCapital ($40k Seed + Atomic Grants)',target:'atlas-gradcapital-india',kind:'related'},{label:'Z Fellows Accelerator',target:'atlas-z-fellows',kind:'related'}],
    'atlas-a16z-speedrun': [{label:'a16z Speedrun Alpha Fellowship & Talent Track',target:'atlas-a16z-alpha-fellowship',kind:'after'}],
    'atlas-a16z-alpha-fellowship': [{label:'Y Combinator · Work at a Startup (SWE & Internships)',target:'atlas-yc-work-at-a-startup',kind:'related'}]
  };
}

function mergeBuiltInRefs(existingRefs = {}) {
  const merged = {...existingRefs};
  for (const [fromId, defaults] of Object.entries(builtInRefs())) {
    const current = Array.isArray(merged[fromId]) ? [...merged[fromId]] : [];
    for (const ref of defaults) {
      if (!current.some(item => item?.target === ref.target && item?.kind === ref.kind)) {
        current.push({...ref});
      }
    }
    merged[fromId] = current;
  }
  return merged;
}

export function defaultState() {
  return {groups:builtInGroups(),tasks:[],parents:{},refs:mergeBuiltInRefs({})};
}

export function readState() {
  const current = localStorage.getItem(stateKey);
  if (current === null) return defaultState();
  const parsed = JSON.parse(current);
  if (!parsed || typeof parsed !== 'object') return defaultState();
  const state = {
    groups:Array.isArray(parsed.groups) ? parsed.groups : [],
    tasks:Array.isArray(parsed.tasks) ? parsed.tasks : [],
    parents:parsed.parents && typeof parsed.parents === 'object' ? parsed.parents : {},
    refs:mergeBuiltInRefs(parsed.refs && typeof parsed.refs === 'object' ? parsed.refs : {})
  };
  const managed = builtInGroups();
  const byId = new Map(managed.map(node=>[node.id,node]));
  const ids = new Set(state.groups.map(group=>group.id));
  state.groups = state.groups.map(group=>byId.get(group.id) ?? group);
  state.groups.push(...managed.filter(group=>!ids.has(group.id)));
  const events = new Set(hackathons.map(event=>event.id));
  state.groups = state.groups.map(group=>events.has(group.id) ? {...group,url:'./#hackathons/' + group.id} : group);
  return state;
}
export function writeState(state) {
  localStorage.setItem(stateKey,JSON.stringify(state));
}
export function isStateChange(event) {
  return event.key === stateKey || event.key === null;
}
