const brief = (pool, tracks, awards, schedule, links = [], strategy = '', checklist = []) => ({
  pool,tracks,awards,schedule,links,strategy,checklist
});
const source = (label,url) => ({label,url});

export const eventDetails = {
  neo4j:brief('US$6,197 estimated hardware value',['Overall competition · Relate by Neo4j'],[
    ['First','Mac Studio · US$3,799 estimated'],['Second','Mac mini · US$1,499 estimated'],['Third','Mac mini · US$899 estimated']
  ],[['Build window','11 Nov–11 Dec 2026 (Pacific)'],['Judging','11–16 Dec 2026 (Pacific)'],['Results','17 Dec 2026, 6 p.m. PST']],[
    source('Official rules','https://relate.devpost.com/rules')
  ],
  'Build a local-first AI agent powered by Relate (embedded Neo4j graph DB) where Cypher multi-hop graph traversal unlocks reasoning vector RAG misses.',
  ['Show live Cypher graph queries in demo video','Keep runtime local/embedded via Relate','Ship clean schema diagram + seeded sample graph']),
  qnx:brief('US$50,000 cash across listed awards',[
    'Robotics & medical','Automotive & mobility','Low-level software','Developer tooling & host tools','Open-source contributions & ports'
  ],[
    ['Overall grand prize','US$10,000'],['Winner in each of five tracks','US$4,000 each'],['Runner-up in each of five tracks','US$2,000 each'],
    ['Honorable mentions','Three × US$1,000'],['Best tutorial and best QNX-specific use','US$3,500 each'],['Community choice','Feature and QNX merchandise']
  ],[['Build window','2 Nov–15 Dec 2026 (Eastern)'],['Judging','15–29 Jan 2027 (Eastern)'],['Results','4 Feb 2027, 2 p.m. EST']],[
    source('Official rules and awards','https://qnx.devpost.com/rules')
  ],
  'Target QNX SDP 8.0 and prove why hard real-time determinism/IPC matters (e.g. robotics control, low-level host tool, or OSS port); also publish a tutorial for the $3,500 bonus track.',
  ['Run natively on QNX SDP 8.0 (not generic Linux)','Benchmark latency/deterministic execution','Include build instructions + optional tutorial post']),
  'silicon-valley':brief('US$500+ advertised',['Open innovation'],[
    ['First','US$500 cash'],['Second through tenth','Placement recognition. No cash amounts listed.']
  ],[['Build and submit','8 Nov–15 Dec 2026 (Eastern)'],['Planned judging','16–20 Dec 2026'],['Results','21 Dec 2026, 9 a.m. EST']],[
    source('Organizer prize page','https://silicon-valley-buildathon.devpost.com/')
  ],
  'Ship a fast vertical MVP with a live deployed URL and crystal-clear 90-second product pitch; open-innovation rounds reward polish and immediate user value over complex slides.',
  ['Deploy working URL with zero auth blockers','Record tight 90s demo showing core loop','Cross-submit compatible original sprint artifacts where rules allow']),
  hetic:brief('€1,000 cash',['AI agents for founders','Critical thinking by design award'],[
    ['Grand prize','€600'],['Runner-up','€250'],['Critical thinking by design','€150']
  ],[['Build opens','16 Nov 2026, 9 a.m. Paris time'],['Conflicting submission times','18 Dec at 5 p.m. CET in the rules and 11 p.m. CET on the listing'],['Judging','19 Dec 2026–8 Jan 2027'],['Results','Week of 11 Jan 2027']],[
    source('Rules with earlier cutoff','https://ai-agents-founders-hetic-26.devpost.com/rules')
  ],
  'Notice higher-education 2–4 student team cap and earlier rules cutoff (Dec 18 5 p.m. CET); emphasize human-in-the-loop critical thinking & verifiable decision traces for the HETIC special prize.',
  ['Submit before the earlier 5 p.m. CET rules cutoff','Verify 2–4 higher-ed student team compliance','Highlight founder decision verification / critical thinking UX']),
  arbiter:brief('US$7,800 advertised value, including credits',['General','Rethinking Waste'],[
    ['First per track','US$100 cash + US$2,000 in credits'],['Second per track','US$50 cash + US$1,500 in credits'],
    ['Participation award','Listed at US$500. Verify the terms on Devpost.']
  ],[['Submission window','20 Oct–20 Dec 2026 (Pacific)'],['Judging','20–30 Dec 2026 (Pacific)'],['Results','31 Dec 2026, 9 a.m. PST']],[source('Prize breakdown','https://arbiter-hacks-v1.devpost.com/')],
  'Students-only round: pick the narrower "Rethinking Waste" track to beat competition density, quantify measurable waste/efficiency savings, and verify credit terms.',
  ['Verify student enrollment ID','Enter Rethinking Waste for lower saturation','Quantify waste reduction metrics in README']),
  codegeist:brief('US$120,000 cash, plus listed tickets and items',['Apps for software teams','Apps for business teams','Apps for service teams'],[
    ['First per category','US$15,000 + 2 Team 2027 tickets, travel excluded'],['Second per category','US$8,000'],['Third per category','US$5,000'],
    ['Rovo agents','6 × US$1,500'],['Atlassian MCP','6 × US$1,500'],['Teamwork Graph','6 × US$1,500'],['Marketplace apps','6 × US$1,500'],
    ['Participation','Swag packs for the first 300 eligible participants, subject to the rules']
  ],[['Registration and submissions','27 Oct–22 Dec 2026 (Pacific)'],['Judging','5 Jan–3 Feb 2027 (Pacific)'],['Results','15 Feb 2027, 9 a.m. PST']],[
    source('Official categories and prizes','https://codegeist2026.devpost.com/rules')
  ],
  'Highest ROI strategy: build on Atlassian Forge and stack multiple bonus modules in one cohesive app — `rovo:agent`, `rovo:mcp` (Atlassian MCP), and `/graphql/twg` (Teamwork Graph) — so your single submission competes for both main category awards and 4 × $1,500 bonus tracks.',
  ['Deploy working Forge app (Jira/Confluence/JSM)','Expose `rovo:agent` + `rovo:mcp` + `/graphql/twg`','Submit cleanly before Dec 22 to catch top-300 swag cutoff']),
  slay:brief('US$4,500 in listed cash awards, plus perks',['Open AI event','Beginner award'],[
    ['Grand prize','US$2,000'],['Runner-up','US$1,200'],['Third','US$800'],['Best beginner project','US$500'],['Sponsor and participation awards','Credits and certificates per the official listing']
  ],[['Build opens','7 Nov 2026'],['Conflicting deadlines','Rules say 7 Dec. Devpost schedule shows 25 Dec 2026, 5 p.m. EST.'],['Judging shown on Devpost','26–30 Dec 2026 (Eastern)'],['Results shown on Devpost','31 Dec 2026, 6 p.m. EST']],[
    source('Devpost schedule','https://slayy-hacks.devpost.com/details/dates'),source('Listed awards','https://slayy-hacks.devpost.com/')
  ],
  'Reconcile the rules vs Devpost deadline discrepancy with organizers first before investing sprint hours; if still accepting submissions until Dec 25, pair with beginner/sponsor tracks.',
  ['Confirm active submission acceptance in Devpost discussions','Check sponsor API credit requirements','Target open AI end-to-end usability']),
  'agentic-web':brief('US$10,000 public cash + US$2,750 public Otari credits',['Open agentic website','Separate employee award'],[
    ['First','US$5,000 cash + US$1,500 credits'],['Second','US$3,000 cash + US$750 credits'],['Third','US$2,000 cash + US$500 credits'],
    ['Employee award','US$250 Otari credits per eligible winner, per the rules']
  ],[['Build and submit','12 Nov 2026–11 Jan 2027 (Pacific)'],['Judging','11–18 Jan 2027 (Pacific)'],['Results','19 Jan 2027, 8 a.m. PST']],[
    source('Cognizant rules','https://cognizant-agenticweb.devpost.com/rules')
  ],
  'Co-hosted by Cognizant, MIT NANDA & Mozilla: ship a complete, polished agent-interoperable web product (open protocols, machine-readable capabilities, discovery + real multi-agent delegation), not a toy CLI wrapper.',
  ['Implement open agentic web discovery / NANDA interoperability','Show live agent-to-web end-to-end execution','Polish UI/UX for judging criterion #2 (Design)']),
  twilio:brief('US$30,000 cash',['Voice AI Agent','Voice-first NPC'],[
    ['First per track','US$7,500'],['Second per track','US$3,000'],['Honorable mentions','6 × US$1,500']
  ],[['Registration and submissions','1 Dec 2026–25 Jan 2027 (Pacific)'],['Judging','4–16 Feb 2027 (Pacific)'],['Results','19 Feb 2027, 2 p.m. PST']],[
    source('Twilio rules','https://twilio.devpost.com/rules')
  ],
  'Must run over live interactive telephony using Conversation Relay, Media Streams, Agent Connect, or Elastic SIP Trunking; the "Voice-first NPC" track typically has fewer entries than Voice AI Agent and rewards low-latency barge-in handling.',
  ['Expose a live testable phone number for judges','Use Twilio Conversation Relay or Media Streams','Minimize turn latency & handle interruptions smoothly']),
  hackout:brief('US$3,000 cash',['Finance','Biomedical','Sustainability','Lifestyle','Quantum'],[
    ['Grand prize','US$1,000'],['Winner per category','US$300 each'],['Community Impact','US$500']
  ],[['Judging','1–28 Feb 2027 (Eastern)'],['Results','28 Feb 2027, 9 a.m. EST']],[
    source('Rules and high-school eligibility','https://hackout-branchout.devpost.com/rules'),source('Devpost schedule','https://hackout-branchout.devpost.com/details/dates')
  ],
  'Verify eligibility first (strictly high-school students only); if ineligible, deprioritize or mentor younger builders rather than submitting.',
  ['Verify high-school eligibility rule before starting','Focus on Quantum or Biomedical if eligible']),
  adaptive:brief('₹6,00,000 advertised · ₹3,00,000 cash and ₹3,00,000 credits',['Individual model-building challenge'],[
    ['First','₹1,50,000 cash'],['Second','₹1,00,000 cash'],['Third','₹50,000 cash'],['Weekly giveaways','Equipment and additional benefits per organizer']
  ],[['Program runs','19 Nov–21 Dec 2026'],['Submission window','10–17 Dec 2026']],[
    source('HackCulture event guide','https://hackculture.io/blog/build-your-own-ai-model-adaptive-intelligence-challenge')
  ],
  'Adaption requires building/fine-tuning a custom model that measurably beats a base model benchmark AND releasing open weights; publish clean eval harnesses + Hugging Face container/weights by Dec 17.',
  ['Pick a concrete reasoning/coding/eval benchmark to beat','Log reproducible before/after base-model metrics','Release open weights + clean model card on HF']),
  aicd:brief('Trophy and recognition. Cash total unconfirmed.',['App + Agent','Country, continental and global rounds'],[
    ['Global winner','Title and trophy'],['Participation, finalist and winners','Verifiable certificates'],['Partner awards','Only as confirmed by organizers']
  ],[['Kickoff','16 Jan 2027'],['Country demos','8–21 Feb 2027'],['Global finals','6–7 Mar 2027'],['Results','15 Mar 2027']],[
    source('Official rules','https://aicommunitydays.ai/hackathon/rules'),source('India round','https://aicommunitydays.ai/hackathon/india')
  ],
  'Multi-stage format (India round -> Continental -> Global): pair an App + Agent architecture by Jan 5 registration and reuse your strongest agentic prototype cleanly for regional demo validation.',
  ['Register for India round before Jan 5, 2027','Build hybrid UI + autonomous agent workflow','Prepare live 3-minute regional demo deck']),
  climate:brief('Up to ₹35 lakh grant funding as described by the organizer',['Climate-tech startup incubation'],[
    ['Cohort funding','Grant support for selected startups, subject to organizer terms'],['Other support','Mentoring, pilot support and market access']
  ],[['Applications close','10 Dec 2026'],['Next stages','Shortlist and review, followed by cohort selection']],[
    source('Villgro and MBRDI program','https://climatetechincubator.villgroapps.org/')
  ],
  'Strict gate: requires DPIIT-recognized Indian startup, TRL ≥ 5 prototype, active paying customers, and alignment with Villgro/MBRDI climate/mobility pillars — do not spend application time without company eligibility.',
  ['Verify DPIIT registration & TRL ≥ 5 traction','Quantify measurable CO2/waste impact','Highlight commercial pilot readiness with MBRDI']),
  hackz:brief('₹1,83,000 across listed prizes',[
    'Women’s safety and digital security','Supply chain, logistics and authenticity','Environment and disaster response','FinTech and fraud prevention','Health, privacy and MedTech','Infrastructure, energy and grid security'
  ],[['First','₹75,000'],['Second','₹50,000'],['Third','₹25,000'],['Best women’s team','₹15,000'],['Track prize','₹3,000 per track × six']],
  [['Round 1 proposal','15 Dec 2026, deadline date listed'],['In-person finale','29–30 Jan 2027']],[
    source('Organizer listing on Unstop','https://unstop.com/hackathons/hackz26-computer-science-and-engineering-association-csea-ceg-anna-university-1776729')
  ],
  'Target Security/FinTech/Grid tracks with a tight architectural proposal (threat model + working prototype link) for Round 1 by Dec 15, then prepare an offline-resilient live hardware/software demo for Chennai.',
  ['Submit crisp Round 1 deck with architecture diagram by Dec 15','Include working prototype video link in Unstop PDF','Verify in-person team travel availability Jan 29–30']),
  zeai:brief('Up to ₹20 lakh in prizes and opportunities',['Junior level','Senior level','12 domains'],[
    ['Grand winner','₹10,00,000 advertised, plus a three-day internship opportunity in Malaysia'],['Domain winners','24 awards advertised. Individual values unconfirmed.']
  ],[['Registration deadline','15 Jan 2027'],['Later stages','Confirm on the event site']],[
    source('Made in India event website','https://ze-ai-mih.vercel.app/'),source('ZeAI organizer announcements','https://in.linkedin.com/company/zeaisoft')
  ],
  'Pick one of the 12 domain tracks aligned to your core AI/systems portfolio before Jan 15 registration, and confirm prize/travel breakdown directly in official rules before committing heavy finals effort.',
  ['Select Senior level & strongest domain before Jan 15','Confirm regional/finale evaluation rules with ZeAI Soft','Leverage existing reusable agent/AI backend']),
  shakti:brief('Up to ₹10 lakh bounty pool',['Nationwide database security challenge'],[
    ['Awards','Organizer determines individual awards under its published terms']
  ],[['Official event window','4–14 Dec 2026'],['Registration cutoff','12 Dec 2026'],['Submission cutoff','14 Dec 2026'],['Results scheduled','20 Dec 2026']],[
    source('IITM Pravartak organizer page','https://shaktidb.iitmpravartak.net/hackathon/')
  ],
  'High-ROI security challenge: ShaktiDB builds on PostgreSQL — focus fuzzing & manual source/protocol audits on custom extensions, parser edge cases, privilege escalation, auth bypass, and crash/memory bugs for Critical CVSS tiers (~₹60k/bug).',
  ['Register before Dec 12 and isolate testing inside official lab env','Fuzz custom ShaktiDB extensions & privilege boundaries','Submit detailed CVSS-scored reproducible PoC by Dec 14']),
  aadhaar:brief('₹19 lakh total reported by a third-party listing',['Interoperable digital wallets using Aadhaar Verifiable Credentials'],[
    ['Reported winner','₹5,00,000'],['Reported first runners-up','3 × ₹3,00,000'],['Reported second runners-up','5 × ₹1,00,000'],['Verification','All tiers are from a secondary listing. Confirm with UIDAI.']
  ],[['Reported initial cutoff','20 Dec 2026'],['Reported prototype round','24 Dec 2026–20 Jan 2027'],['Reported demo day','28 Jan 2027']],[
    source('UIDAI Innovation Sandbox','https://sandbox.uidai.gov.in/ideathonPage'),source('Third-party schedule','https://eventopia.in/event/aadhaar-vc-id-athon-2-0-2027-01-28-ipg'),source('Reported prize','https://www.thestartupopportunity.com/opportunities/idathon-aadhaar-verifiable-credentials-vc-20')
  ],
  'UIDAI explicitly prioritizes low-adoption sectors paired with **Agentic AI** and privacy-preserving verifiable consent flows; confirm exact startup/student team rules on sandbox.uidai.gov.in before Dec 20.',
  ['Confirm official dates on UIDAI Innovation Sandbox','Design privacy-first Agentic AI + selective disclosure VC flow','Avoid routine/duplicate KYC-only pitches']),
  pcbway:brief('US$8,400 in itemized cash awards, plus items and coupons',['Edge AI & IoT','Robotics','Power','Open theme','Mechanical'],[
    ['Two awards listed above the main ranks','US$1,500 each plus items'],['Second prize as labeled on the event page','US$2,000 plus items'],
    ['First prize as labeled','3 × US$800 plus items'],['Third prize','10 × US$100 plus coupons'],['Popular design and participation','See organizer for non-cash awards']
  ],[['Submission window','1 Sep 2026–24 Jan 2027'],['Review','25 Jan–25 Feb 2027'],['Results','5 Mar 2027']],[],
  'Judging weights Design & Innovation (~30%) and Practical Impact (~30%) alongside reproducibility: publish complete open-source Gerbers, BOM, schematics, firmware repo, CAD files, and crisp build photos — pairs naturally with Hackaday Prize & Tiny Tapeout.',
  ['Include complete Gerbers, BOM, schematics & firmware code','Enter Edge AI & IoT or Robotics with live demo video','Cross-document build logs for Hackaday Prize']),
  cyberpeace:brief('₹90,000 cash',['Agentic AI tools','Creator content'],[
    ['First','₹45,000'],['Second','₹30,000'],['Third','₹15,000']
  ],[['Round 1 submission','13 Dec 2026, 6 p.m. IST'],['In-person final','3 Jan 2027, IIT Madras']],[],
  'Agentic AI threat triage / cyber-defense tool fits your Hive Forensics / security skill stack cleanly; lock Round 1 PoC submission before Dec 13 6 p.m. IST for the IIT Madras finale.',
  ['Package focused DFIR / OSINT or phishing-defense agent tool','Submit clean Round 1 writeup + demo before Dec 13, 6 p.m. IST','Prepare IIT Madras in-person demo for Jan 3']),
  'tn-police':brief('₹2,25,000 across the three listed cash prizes',['Cybercrime prevention and investigation','Digital intelligence','Interactive honeypot concepts'],[
    ['First','₹1,00,000'],['Second','₹75,000'],['Third','₹50,000'],['Top ten finalists','Mementos and certificates']
  ],[['Abstract deadline','27 Dec 2026'],['Event day','29 Jan 2027']],[
    source('Registration from organizer announcement','https://bit.ly/TNPOLICEHACKATHON2026'),source('Public event listing','https://eventopia.in/event/tn-police-hackathon-2026-2027-01-29-r04')
  ],
  'Interactive Honeypot Concepts or Digital Intelligence aligns closely with Knolo/DFIR forensic agents; submit a concise abstract emphasizing law-enforcement workflow ergonomics and auditability by Dec 27.',
  ['Draft crisp 2-page abstract focused on investigator usability','Build an interactive adaptive honeypot or call/UPI scam tracer','Demonstrate explainable evidence audit trail']),
  contextcon:brief('US$10,000 in awards open across the themes',[
    'Coding agents and development lifecycle','Agentic support','Fraud detection','Marketing','Financial planning','Medical records','Two open-domain challenges'
  ],[['Grand prize','US$4,000'],['Runner-up','US$2,500'],['Third','US$1,500'],['Best shared memory','US$1,000'],['People’s choice','US$1,000']],
  [['Build opens','7 Nov 2026'],['Submission cutoff','17 Jan 2027, 11:59 p.m. PST'],['Judging','18–24 Jan 2027'],['Final demo day','To be announced']],[],
  'Built around YugabyteDB + Meko long-term context memory: solve the "retrieval quality paradox" with multi-session episodic/semantic memory across Coding Agents or Fraud Detection, targeting both Grand Prize ($4k) and Best Shared Memory ($1k).',
  ['Integrate Meko shared memory persistence end-to-end','Show before/after retrieval accuracy over long multi-session chats','Benchmark memory recall across agents before Jan 17']),
  iqoo:brief('₹30 lakh prize pool',['Mobility','Community apps','Smart living','Productivity','Developer tools','Open innovation'],[
    ['Total pool','₹30 lakh'],['Team size','1–3 builders'],['Mode','Offline finale']
  ],[['Registration closes','15 Dec 2026'],['Idea submission','8–15 Dec 2026'],['Prototype build','16–20 Dec 2026'],['Finale','26–27 Dec 2026 (offline)']],[
    source('Official site & registration','https://iqoobuilderscup.reskilll.com/'),
    source('CIT internal interest form','https://forms.gle/yEkvZDgZZNPRvjGv5'),
    source('CIT competition dashboard','https://docs.google.com/spreadsheets/d/19s4dN-0-rjACV0q8JIdloiMI2ErUpGo85hsNhKLkUqo/edit?usp=sharing')
  ],
  'Build a phone-first product that only makes sense on the iQOO 16: pick Productivity or Developer Tools, lean on on-device AI and performance, and show a working prototype in the Dec 16–20 window rather than a slide deck.',
  ['Register on Reskilll before Dec 15 and fill the CIT internal form','Submit a one-page idea with the iQOO 16 hook by Dec 15','Have an installable APK or PWA demo ready for the Dec 26–27 finale']),
  'ey-techathon':brief('₹5,00,000 cash pool',['Voice AI & multilingual AI','Agentic AI','Public services','MSME automation'],[
    ['First prize','₹3,00,000'],['Second prize','₹2,00,000'],['National finalists','Possible EY pre-placement interviews']
  ],[['Hackathon opens','9 Dec 2026'],['Registration deadline','15 Jan 2027'],['Project submission','17 Jan 2027, 11:59 p.m. IST'],['Later rounds','Shortlisted teams present to EY']],[
    source('Official event page','https://www.ey.com/en_in/techathon-7'),
    source('Unstop registration','https://unstop.com/competitions/ey-techathon-70-ey-1839992'),
    source('CIT internal interest form','https://forms.gle/jDSeKWaFVwpQ3cWh9')
  ],
  'Reuse your voice-agent work (AwaazGriha, Night-Shift, Redeem on Bolna) for a multilingual Indian-language voice agent that completes a real public-service or MSME task end to end, with human approval before any action.',
  ['Register on Unstop before Jan 15 and fill the CIT internal form','Pick one official problem statement and record a Tamil/Hindi voice demo','Submit by Jan 17, 11:59 p.m. IST with repo, deck and video'])
};
