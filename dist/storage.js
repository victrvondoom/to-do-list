import {hackathons,programs,twitterLinkedinPrograms,nicheProPrograms} from './opportunities.js';
import {eventDetails} from './event-details.js';
import {atlasTracks,atlasOpportunities} from './opportunity-atlas.js';
import {featuredOrganizations} from './organizations.js';
import {sobData} from './sob-data.js';
import {sobRoute} from './sob-tracker.js';

const stateKey = 'dayboard-opportunity-map-v1';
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
        checked:'2026-12-09',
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
          summary:event.note || (details?.tracks?.join(' · ') ?? ''),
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
  groups.push({id:'juspay',title:'Juspay',parent:'bug-bounty',project:'Bug bounty',url:'./#bug-bounty',evidence:{type:'Vulnerability Disclosure Program',sources:[{label:'Official policy',url:'https://juspay.io/vulnerability-disclosure-policy'}]}},
    {id:'dsa',title:'DSA preparation',parent:'study',project:'DSA & college academics',url:'./#study/study-0'},
    {id:'academics',title:'College academics',parent:'study',project:'DSA & college academics',url:'./#study/study-1'});
  groups.push(...twitterLinkedinPrograms.map(item => ({
    id:'social-' + item.order,title:item.title,parent:'twitter-linkedin',project:'Twitter / LinkedIn programs',url:'./#twitter-linkedin',
    evidence:{
      type:item.category,
      cadence:item.deadline ? 'Deadline: ' + item.deadline : 'Rolling / check portal',
      summary:item.notes,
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

export function defaultState() {
  return {groups:builtInGroups(),tasks:[],parents:{},refs:{}};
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
    refs:parsed.refs && typeof parsed.refs === 'object' ? parsed.refs : {}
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
