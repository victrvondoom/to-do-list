export const programs = [
  'Google Summer of Code', 'Summer of Bitcoin', 'MLH Fellowship', 'Outreachy',
  'LFX Mentorship', 'Season of KDE', 'Regular open source contributions'
];

export const juspay = {
  title:'Juspay',type:'Vulnerability Disclosure Program',logo:'https://avatars.githubusercontent.com/u/11497632?v=4',
  url:'https://juspay.io/vulnerability-disclosure-policy'
};

export const twitterLinkedinPrograms = [
  {order:1,title:'GSOC · espionage.vercel.app/orgs',category:'Open source',status:'listed',url:'https://espionage.vercel.app/orgs',urlLabel:'espionage.vercel.app/orgs',notes:'GSoC organization and contributor stats directory'},
  {order:2,title:'Merge Forward Buddy program',category:'Mentorship',status:'listed',url:'https://community.cncf.io/merge-forward/',urlLabel:'community.cncf.io/merge-forward',links:[{label:'CNCF group',url:'https://community.cncf.io/merge-forward/'},{label:'CNCF Slack (#merge-forward)',url:'https://slack.cncf.io/'}],notes:'CNCF peer mentorship; monthly meetings on the 1st Tuesday — ask in #merge-forward for active mentor application forms'},
  {order:3,title:'Mesa, Blowhorn, Meshery, Layer5, Solana Foundation',category:'Open source',status:'listed',url:'https://layer5.io/',urlLabel:'layer5.io',links:[{label:'Layer5',url:'https://layer5.io/'},{label:'Meshery',url:'https://github.com/meshery/meshery'},{label:'Solana Foundation',url:'https://solana.org/'}],notes:'Target organizations (Layer5 / Meshery in GSoC & LFX; Solana Scholars & grants on solana.org; note X.Org EVoC for Mesa is sunset, use GSoC/NLnet)'},
  {order:4,title:'Bitshala programs',category:'Fellowship',status:'listed',url:'https://app.bitshala.org',urlLabel:'app.bitshala.org',notes:'Cohort-based Bitcoin FOSS fellowships & study cohorts (Mastering/Programming Bitcoin, Protocol Dev)'},
  {order:5,title:'OpenSSF',category:'Open source',status:'listed',url:'https://openssf.org/',urlLabel:'openssf.org',links:[{label:'openssf.org',url:'https://openssf.org/'},{label:'github.com/ossf',url:'https://github.com/ossf'}],notes:'Open Source Security Foundation mentorships (TUF, GITTUF, SBOMit; also under LFX Mentorship)'},
  {order:6,title:'PBWoC · Point Blank Winter of Code',category:'Open source',status:'listed',url:'https://pointblank.club/woc/',urlLabel:'pointblank.club/woc',notes:'Student-run open-source winter contribution program by Point Blank'},
  {order:7,title:'Contribute to Hugging Face containers',category:'Open source',status:'listed',url:'https://huggingface.co/',urlLabel:'huggingface.co',notes:'Container Repos on HF Hub (cr.hf.co) via hf containers, Docker, or Podman'},
  {order:8,title:'Amplify Your Ideas Hackathon (AWS)',category:'Hackathon',status:'listed',deadline:'2027-01-15',url:'https://builder.aws.com',urlLabel:'builder.aws.com',notes:'Dec 7, 2026 – Feb 22, 2027 · Submission deadline Jan 15, 2027 · $100k cash + $50k AWS credits'},
  {order:9,title:'AWS Builder Center full account',category:'Builder / Account',status:'listed',url:'https://builder.aws.com',urlLabel:'builder.aws.com',notes:'AWS Builder Center profile for hackathon registration, team formation (up to 5), and build articles'},
  {order:10,title:'Paytm merchandise design',category:'Design / Content',status:'listed',url:'https://devpost.com/',urlLabel:'devpost.com',notes:'Using Deck the Pixels giveaways (Google & Adobe Nano Banana Photoshop challenge on Devpost)'},
  {order:11,title:'Blogs & channels in public space',category:'Design / Content',status:'listed',notes:'Build public technical writing and community channels'},
  {order:12,title:'Hive Forensics',category:'Open source',status:'listed',notes:'Open-source DFIR / TheHive security incident response & registry-hive forensics challenge'},
  {order:13,title:'My portfolio',category:'Portfolio',status:'listed',url:'https://www.terishim.com',urlLabel:'terishim.com',notes:'Personal portfolio website'},
  {order:14,title:'2027 Winter Online Hackathon | Peculab Taiwan – Seattle Bridge',category:'Hackathon',status:'listed',notes:'PecuLab (NTNU) Taiwan–Seattle STEM / AI bridge initiative'},
  {order:15,title:'Shakti bls',category:'Needs check',status:'review',notes:'Marked unclear — verify program details'},
  {order:16,title:'Bard Hackathon Starfield',category:'Needs check',status:'review',notes:'Marked unclear — verify hackathon details'},
  {order:17,title:'BOSS Challenge · Bitcoin',category:'Fellowship',status:'listed',url:'https://app.bitshala.org',urlLabel:'app.bitshala.org',notes:'6-week Bitcoin & Lightning FOSS challenge (Jan–Feb format with Chaincode Labs / Bitshala)'},
  {order:18,title:'Halluminate Research Fellowship',category:'Fellowship',status:'listed',url:'https://halluminate.ai/experts',urlLabel:'halluminate.ai/experts',notes:'4–6 month RL & AI agent benchmark fellowship ($5k/mo stipend + $20k bonus + $40k–$120k compute/data)'}
];

export const nicheProPrograms = [
  {id:'mlh-spring-2027',title:'MLH Fellowship (Spring 2027)',domain:'Fellowship',funding:'$1,000–$5,000 educational stipend · 12 wks (~20 hrs/wk remote)',deadline:'2027-01-04',url:'https://fellowship.mlh.io/',strategy:'Apply before Jan 4, 2027 (Spring batch Jan 25 – Apr 16); prior MLH Hackathon / Global Hack Week + clean GitHub code sample recommended.'},
  {id:'outreachy-may-2027',title:'Outreachy (May – Aug 2027 Cohort Prep)',domain:'Fellowship',funding:'$7,000 USD total ($3k + $4k) · 30 hrs/wk remote',deadline:'2027-02-01',url:'https://www.outreachy.org/apply/',strategy:'Dec 2026–Mar 2027 batch is underway; May 2027 community sign-ups run Jan–Feb 2027 and initial apps typically open Feb 2027.'},
  {id:'nlnet-ngi0',title:'NLnet / NGI Zero Grants',domain:'Systems & Infra',funding:'EU-backed R&D grants for open internet & FOSS',url:'https://nlnet.nl/',strategy:'Write a concrete milestone proposal for systems, Mesa/graphics, privacy, or protocol work.'},
  {id:'sovereign-tech-fund',title:'Sovereign Tech Fund (STF)',domain:'Systems & Infra',funding:'Public-interest grants & fellowships for critical FOSS',url:'https://sovereigntechfund.de/',strategy:'Target security hardening, testing, or maintenance milestones on foundational infrastructure.'},
  {id:'rust-fellowship',title:'Rust Foundation Fellowships',domain:'Systems & Infra',funding:'6–12 mo fellowship (~$1,000/mo + travel/training)',url:'https://rustfoundation.org/',strategy:'Land consistent contributions in rustc, Cargo, or an official Rust working group first.'},
  {id:'opensats',title:'OpenSats (General, LTS & RED)',domain:'Bitcoin & Protocol',funding:'General FOSS grants, core LTS, and RED security red-team credits',url:'https://opensats.org/',strategy:'Build a track record in Bitcoin/Nostr FOSS or security auditing before proposing a grant.'},
  {id:'spiral-btc',title:'Spiral Bitcoin Grants',domain:'Bitcoin & Protocol',funding:'BTC grants for Bitcoin, Lightning & privacy-preserving open AI',url:'https://spiral.xyz/',strategy:'Pitch a tightly scoped wallet, Lightning, or open-source privacy AI deliverable.'},
  {id:'ethereum-epf',title:'Ethereum Protocol Fellowship (EPF)',domain:'Bitcoin & Protocol',funding:'Multi-month core protocol & client engineering fellowship',url:'https://epf.wiki/',strategy:'Work through the EPF Study Group materials and open an issue/PR on a core client repo.'},
  {id:'mats',title:'MATS (ML Alignment Theory Scholars)',domain:'AI & Research',funding:'10–12 wk stipended research (includes Anthropic Stream)',url:'https://www.matsprogram.org/',strategy:'Publish 1 reproducible interpretability, robustness, or agent-eval mini-project first.'},
  {id:'anthropic-fellows',title:'Anthropic Fellows Program',domain:'AI & Research',funding:'4-month empirical AI safety, ML systems & RL fellowship',url:'https://www.anthropic.com/',strategy:'Highlight public empirical ML systems, evals, or adversarial robustness artifacts.'},
  {id:'spar',title:'SPAR (Supervised Program for Alignment Research)',domain:'AI & Research',funding:'Part-time remote mentored research (5–40 hrs/wk)',strategy:'Strong stepping stone to test independent AI safety/security research alongside college.'},
  {id:'google-patch-rewards',title:'Google Patch Rewards & OSS VRP',domain:'Security & Bounty',funding:'Cash rewards for proactive security patches & supply-chain findings',url:'https://bughunters.google.com/',strategy:'Submit proactive fuzzing harnesses or security-hardening PRs to in-scope OSS projects.'},
  {id:'trail-of-bits',title:'Trail of Bits Internships / Winternships',domain:'Security & Bounty',funding:'Mentor-guided summer & winter security engineering tracks',url:'https://www.trailofbits.com/',strategy:'Contribute to Trail of Bits OSS tools (Slither, Echidna) or publish binary/contract writeups.'},
  {id:'immunefi',title:'Immunefi (Solana & Web3 Bounties)',domain:'Security & Bounty',funding:'Protocol & Rust smart-contract bug bounties',url:'https://immunefi.com/',strategy:'Audit Rust-based Solana programs for account validation, signer, and logic flaws.'},
  {id:'superteam-earn',title:'Superteam Earn (Solana)',domain:'Bitcoin & Protocol',funding:'USDC/SOL technical bounties, grants & incubator fast-tracks',url:'https://earn.superteam.fun/',strategy:'Win technical bounties first to build proof-of-work for Solana ecosystem grants.'},
  {id:'unitary-fund',title:'Unitary Fund Microgrants',domain:'AI & Research',funding:'Equity-free ~$4,000 flat-rate quantum OSS microgrants',url:'https://unitary.foundation/',strategy:'No institutional affiliation needed — pitch a focused open-source quantum tool or benchmark.'}
];

export const proReadinessChecklist = [
  'Pin 2–3 high-leverage target programs in Catch-up Radar so deadlines stay front and center',
  'Keep terishim.com and GitHub pinned repos updated with 2–3 reproducible systems, AI, or security projects',
  'Ship 1 small, well-scoped upstream PR or issue reproduction before reaching out to mentors',
  'Use public community channels (CNCF Slack, Discord, Study Groups) instead of cold DMs when prohibited',
  'Track every submission, mentor reply, and status update weekly and export JSON/CSV backups'
];

export const programBriefs = {
  'MLH Fellowship':{
    summary:'12-week remote internship alternative in ~10-person Pods across Open Source, Software Engineering / Externship, SRE, and Web3 tracks (~20 hrs/wk, $1,000–$5,000 educational stipend).',
    schedule:'Spring 2027 deadline: Jan 4, 2027 (Batch: Jan 25 – Apr 16, 2027) · Summer: Jun–Aug (apps Feb–Apr) · Fall: Sep–Dec (apps Jun–Aug)',
    eligibility:'18+, non-embargoed countries, proficient coding sample on GitHub, and prior MLH Hackathon or Global Hack Week participation.',
    links:[
      {label:'fellowship.mlh.io',url:'https://fellowship.mlh.io/'},
      {label:'github.com/MLH-Fellowship',url:'https://github.com/MLH-Fellowship'}
    ]
  },
  'Outreachy':{
    summary:'Paid 12-week remote FOSS & open-science internships ($7,000 USD total: $3,000 after Feedback #1 + $4,000 after Feedback #3; 30 hrs/wk).',
    schedule:'Dec 2026–Mar 2027 cohort active (Dec 7 – Mar 8). Next May–Aug 2027 cohort: community sign-ups Jan–Feb 2027, project submissions Mar 2027, initial apps typically open Feb 2027.',
    eligibility:'Initial eligibility screening → Contribution period (small mentor-guided tasks/PRs) → Final project application.',
    links:[
      {label:'outreachy.org',url:'https://www.outreachy.org/'},
      {label:'Apply guide',url:'https://www.outreachy.org/apply/'},
      {label:'Communities',url:'https://www.outreachy.org/communities/'}
    ]
  }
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
export function formatCountdown(value, now = Date.now()) {
  if (!value) return '';
  const diff = deadlineTime(value) - now;
  if (diff <= 0) return 'Deadline passed';
  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) return days + 'd ' + hours + 'h left';
  if (hours > 0) return hours + 'h ' + minutes + 'm left';
  return Math.max(1,minutes) + 'm left';
}
export function eventRows(now = Date.now(), extraHackathons = []) {
  const order = {upcoming:0,review:1,closed:2};
  const rows = [...hackathons,...extraHackathons].map(event => {
    const action = nextAction(event);
    const status = event.review || !action ? 'review' : deadlineTime(action) >= now ? 'upcoming' : 'closed';
    return {...event,action:action ?? event.reported,status};
  });
  rows.sort((a,b) => order[a.status] - order[b.status] || deadlineTime(a.action) - deadlineTime(b.action) || a.title.localeCompare(b.title));
  let rank = 0;
  return rows.map(event => ({...event,rank:event.status === 'upcoming' ? ++rank : null}));
}
