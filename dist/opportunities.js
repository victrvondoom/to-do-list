export const programs = [
  'Google Summer of Code', 'Summer of Bitcoin', 'MLH Fellowship', 'Outreachy',
  'LFX Mentorship', 'Season of KDE', 'Regular open source contributions'
];

export const juspay = {
  title:'Juspay',type:'Vulnerability Disclosure Program',logo:'https://avatars.githubusercontent.com/u/11497632?v=4',
  url:'https://juspay.io/vulnerability-disclosure-policy'
};

const row = (id,title,platform,source,fields = {}) => ({id,title,platform,source,...fields});
const devpost = (id,title,slug,submit,extra = {}) =>
  row(id,title,'Devpost','https://' + slug + '.devpost.com/details/dates',{submit,...extra});

export const hackathons = [
  devpost('neo4j','Relate by Neo4j Hackathon','relate','2026-12-11T18:00:00-08:00'),
  devpost('qnx','QNX Global Hackathon','qnx','2026-12-15T14:00:00-05:00',{note:'Listed as QNX Buildathon in your notes.'}),
  devpost('silicon-valley','Silicon Valley Buildathon','silicon-valley-buildathon','2026-12-15T23:45:00-05:00'),
  devpost('hetic','AI Agents for Founders Challenge · HETIC 2026','ai-agents-founders-hetic-26',null,{review:true,reported:'2026-12-18T17:00:00+01:00',note:'Earlier official rules cutoff shown. Devpost displays a later time. Higher-education student teams of 2–4.'}),
  devpost('arbiter','Arbiter Hacks V1','arbiter-hacks-v1','2026-12-20T21:00:00-08:00',{note:'Students only.'}),
  devpost('codegeist','Codegeist 2026','codegeist2026','2026-12-22T12:00:00-08:00'),
  devpost('slay','SLAY HACKS','slayy-hacks',null,{review:true,note:'Devpost schedule: Dec 25, 5 p.m. EST. The rules say Dec 7. Check the listing before relying on either date.',source:'https://slayy-hacks.devpost.com/rules'}),
  devpost('agentic-web','Open Agentic Web Challenge','cognizant-agenticweb','2027-01-11T08:00:00-08:00'),
  devpost('twilio','Twilio Voice AI Hackathon','twilio','2027-01-25T17:00:00-08:00'),
  devpost('hackout','HackOut! 2027','hackout-branchout','2027-01-31T23:59:00-05:00',{note:'High-school students only. The event page says Jan 31 at 11:59 p.m. EST.',source:'https://hackout-branchout.devpost.com/'}),
  row('adaptive','Adaptive Intelligence Challenge','HackCulture','https://hackculture.io/hackathons/adaptive-intelligence-challenge',{submit:'2026-12-17',note:'Dec 17 is the submission deadline. The challenge ends Dec 21.'}),
  row('aicd','AICD Global Hackathon 2027','AI Community Days','https://aicommunitydays.ai/hackathon',{apply:'2027-01-05T23:59:00+01:00',submit:'2027-02-07T23:59:00+01:00',note:'Dates follow the organizer’s global schedule.'}),
  row('climate','Climate Tech Incubator 2.0','Villgro / MBRDI','https://climatetechincubator.villgroapps.org/',{apply:'2026-12-10',note:'Incubator application for eligible India-incorporated companies.'}),
  row('hackz','HackZ’26 · Anna University','Unstop','https://api.unstop.com/hackathons/hackz26-computer-science-and-engineering-association-csea-ceg-anna-university-1776729',{apply:'2026-12-15T10:00:00+05:30',submit:'2026-12-15',note:'Finale Jan 29–30, 2027.'}),
  row('zeai','ZeAI Made in India Hackathon 2027','ZeAI Soft','https://ze-ai-mih.vercel.app/',{apply:'2027-01-15',note:'Registration date from the organizer’s announcement.'}),
  row('shakti','Hack ShaktiDB','IITM Pravartak','https://shaktidb.iitmpravartak.net/hackathon/',{apply:'2026-12-12',submit:'2026-12-14'}),
  row('aadhaar','Aadhaar VC ID’athon 2.0','UIDAI','https://eventopia.in/event/aadhaar-vc-id-athon-2-0-2027-01-28-ipg',{review:true,reported:'2026-12-20',note:'Dec 20 is reported by listings. Verify with UIDAI before applying.'}),
  row('pcbway','PCBWay 9th Project Design Contest','PCBWay','https://www.pcbway.com/activity/9th-project-design-contest.html',{submit:'2027-01-24',note:'The organizer gives a calendar date without a cutoff time.'}),
  row('cyberpeace','CyberPeace Foundation ISR Innovation Hackathon','Unstop','https://api.unstop.com/competitions/cyberpeace-foundation-isr-innovation-hackathon-defence-intelligence-summit-2027-iit-madras-1794097',{apply:'2026-12-07T18:00:00+05:30',submit:'2026-12-13T18:00:00+05:30',note:'Submission is Round 1. Finale Jan 3, 2027.'}),
  row('tn-police','TN Police Hackathon 2026','Tamil Nadu Police','https://www.pixnoy.com/post/6713223861335717602020/',{apply:'2026-12-27',submit:'2026-12-27',note:'Abstract due Dec 27. Event Jan 29, 2027.',sourceLabel:'Organizer announcement'}),
  row('contextcon','ContextCon: Remember Everything','HackerEarth','https://www.hackerearth.com/lp/challenges/contextcon',{submit:'2027-01-17T23:59:00-08:00',note:'Organizer date is Jan 17 Pacific time.'})
];

const ist = new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
const calendar = new Intl.DateTimeFormat('en-IN',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
const dateOnly = value => /^\d{4}-\d{2}-\d{2}$/.test(value);
export function displayDate(value) {
  if (!value) return '—';
  if (dateOnly(value)) return calendar.format(new Date(value));
  return ist.format(new Date(value));
}
function deadlineTime(value) {
  if (!value) return Infinity;
  return new Date(dateOnly(value) ? value + 'T23:59:59+05:30' : value).valueOf();
}
export function nextAction(event) {
  return event.apply ?? event.submit;
}
export function eventRows(now = Date.now()) {
  const order = {upcoming:0,review:1,closed:2};
  const rows = hackathons.map(event => {
    const action = nextAction(event);
    const status = event.review || !action ? 'review' : deadlineTime(action) >= now ? 'upcoming' : 'closed';
    return {...event,action:action ?? event.reported,status};
  });
  rows.sort((a,b) => order[a.status] - order[b.status] || deadlineTime(a.action) - deadlineTime(b.action) || a.title.localeCompare(b.title));
  let rank = 0;
  return rows.map(event => ({...event,rank:event.status === 'upcoming' ? ++rank : null}));
}
