export const programs = [
  'Google Summer of Code', 'Summer of Bitcoin', 'MLH Fellowship', 'Outreachy',
  'LFX Mentorship', 'Season of KDE', 'Regular open source contributions'
];

export const juspay = {
  title:'Juspay',type:'Vulnerability Disclosure Program',logo:'https://avatars.githubusercontent.com/u/11497632?v=4',
  url:'https://juspay.io/vulnerability-disclosure-policy'
};

export const twitterLinkedinPrograms = [
  {order:1,title:'GSOC · espionage.vercel.app/orgs',category:'Open source',status:'listed',verified:true,checked:'2026-12-09',url:'https://espionage.vercel.app/orgs',urlLabel:'espionage.vercel.app/orgs',sources:[{label:'GSoC orgs explorer',url:'https://espionage.vercel.app/orgs'}],notes:'GSoC organization and contributor PR analytics directory',strategy:'Filter for orgs accepting ≥ 5 slots/yr with active PR merges and winter commits, then mirror past finalists’ first 3 merged PRs before proposal day.'},
  {order:2,title:'Merge Forward Buddy program',category:'Mentorship',status:'listed',verified:true,checked:'2026-12-09',url:'https://community.cncf.io/merge-forward/',urlLabel:'community.cncf.io/merge-forward',sources:[{label:'CNCF Merge Forward',url:'https://community.cncf.io/merge-forward/'},{label:'CNCF Slack (#merge-forward)',url:'https://slack.cncf.io/'}],notes:'CNCF peer mentorship; monthly meetings on 1st Tuesday — active mentor forms shared in #merge-forward',strategy:'Join #merge-forward on CNCF Slack before the 1st Tuesday monthly call, land 1–2 docs/test PRs in a target CNCF repo first, then submit the form.'},
  {order:3,title:'Mesa, Blowhorn, Meshery, Layer5, Solana Foundation',category:'Open source',status:'listed',verified:true,checked:'2026-12-09',url:'https://layer5.io/community/mentorship-programs',urlLabel:'layer5.io/mentorship',sources:[{label:'Layer5 Mentorship',url:'https://layer5.io/community/mentorship-programs'},{label:'Meshery',url:'https://github.com/meshery/meshery'},{label:'Mesa (Freedesktop GitLab)',url:'https://gitlab.freedesktop.org/mesa/mesa'},{label:'Blowhorn AI',url:'https://github.com/blowhorn-ai'},{label:'Solana Foundation',url:'https://solana.org/'},{label:'X.Org EVoC status (sunset)',url:'https://www.x.org/wiki/Events/EVoC/'}],notes:'Layer5 / Meshery (GSoC & LFX), Mesa 3D (gitlab.freedesktop.org/mesa/mesa; X.Org EVoC is sunset so use GSoC/NLnet), Blowhorn AI (github.com/blowhorn-ai), and Solana grants',strategy:'Pick 1 ecosystem wedge: Layer5/Meshery for fast GSoC & LFX mentorships, Mesa 3D via GSoC/NLnet Open Internet Stack (EVoC sunset), or Solana Rust grants + Superteam Earn.'},
  {order:4,title:'Bitshala programs',category:'Fellowship',status:'listed',verified:true,checked:'2026-12-09',url:'https://app.bitshala.org',urlLabel:'app.bitshala.org',sources:[{label:'Bitshala portal',url:'https://app.bitshala.org'},{label:'Bitshala.org',url:'https://bitshala.org/'}],notes:'Cohort-based Bitcoin FOSS fellowships & study cohorts (Mastering/Programming Bitcoin, Protocol Dev)',strategy:'Finish one study cohort with active weekly seminar participation, then roll directly into Chaincode BOSS Challenge & Bitcoin FOSS fellowships.'},
  {order:5,title:'OpenSSF',category:'Open source',status:'listed',verified:true,checked:'2026-12-09',url:'https://openssf.org/',urlLabel:'openssf.org',sources:[{label:'openssf.org',url:'https://openssf.org/'},{label:'github.com/ossf',url:'https://github.com/ossf'}],notes:'Open Source Security Foundation mentorships (TUF, GITTUF, SBOMit; also under LFX Mentorship)',strategy:'Contribute fuzzing, SBOM, or signing test fixes to GITTUF, Scorecard, or TUF ahead of LFX Spring/Summer terms to stand out among supply-chain applicants.'},
  {order:6,title:'PBWoC · Point Blank Winter of Code',category:'Open source',status:'listed',verified:true,checked:'2026-12-09',deadline:'2026-12-14',url:'https://pointblank.club/woc/',urlLabel:'pointblank.club/woc',sources:[{label:'Point Blank WoC',url:'https://pointblank.club/woc/'}],notes:'Student-run open-source winter contribution program by Point Blank (Bangalore) · maintainer registration thru mid-Dec, projects announced & coding opens Dec 14',strategy:'Use PBWoC as a high-velocity Dec–Jan sprint: claim 2–3 well-scoped issues on Dec 14 launch day and merge tested PRs rapidly ahead of GSoC/MLH.'},
  {order:7,title:'Contribute to Hugging Face containers',category:'Open source',status:'listed',verified:true,checked:'2026-12-09',url:'https://huggingface.co/docs/hub/containers',urlLabel:'huggingface.co/docs/hub/containers',sources:[{label:'Container Repos docs',url:'https://huggingface.co/docs/hub/containers'},{label:'Docker Spaces docs',url:'https://huggingface.co/docs/hub/spaces-sdks-docker'},{label:'HUGS Docker docs',url:'https://huggingface.co/docs/hugs/docker'}],notes:'OCI Container Repos on HF Hub (cr.hf.co) via hf containers CLI, Docker, or Podman',strategy:'Publish reproducible slim CPU/CUDA agent containers on cr.hf.co paired with open benchmarks (like Adaptive Intelligence Challenge) and clean READMEs.'},
  {order:8,title:'Amplify Your Ideas Hackathon (AWS)',category:'Hackathon',status:'listed',verified:true,checked:'2026-12-09',deadline:'2027-01-15',url:'https://builder.aws.com',urlLabel:'builder.aws.com',sources:[{label:'AWS Builder Center',url:'https://builder.aws.com'}],notes:'Dec 7, 2026 – Feb 22, 2027 · Submission deadline Jan 15, 2027 · $100k cash + $50k AWS credits',strategy:'Strict checklist: prove Amplify skill install in AWS Agent Toolkit, deploy a live free-tier Amplify URL, link public GitHub + <3m demo video, publish a 500+ word Builder Center article with projected cost, and pick 1 exact category tag.'},
  {order:9,title:'AWS Builder Center full account',category:'Builder / Account',status:'listed',verified:true,checked:'2026-12-09',url:'https://builder.aws.com',urlLabel:'builder.aws.com',sources:[{label:'AWS Builder Center',url:'https://builder.aws.com'}],notes:'AWS Builder Center profile for hackathon registration, team formation (up to 5), and build articles',strategy:'Set up your profile early and publish 2+ hands-on AWS build articles — the same portfolio directly unlocks Amplify Hackathon & AWS Community Builders (~$500 credits).'},
  {order:10,title:'Paytm merchandise design (Deck the Pixels · Adobe & Nano Banana)',category:'Design / Content',status:'listed',verified:true,checked:'2026-12-09',url:'https://devpost.com/',urlLabel:'devpost.com',sources:[{label:'Devpost challenges',url:'https://devpost.com/'}],notes:'Deck the Pixels: Google & Adobe Nano Banana Photoshop challenge on Devpost; combine with Paytm merch design concept',strategy:'Deliver a crisp apparel/merch mockup pack showing layered Adobe + Nano Banana iteration steps so visual polish doubles as an engineering workflow case study.'},
  {order:11,title:'Blogs & channels in public space',category:'Design / Content',status:'listed',verified:false,checked:'2026-12-09',sources:[],notes:'Personal goal: publish technical blogs and community channels consistently',strategy:'Repurpose every hackathon build or security finding twice: one deep paid pitch (DigitalOcean $400 / LWN.net $400+) and one fast Builder Center / portfolio breakdown.'},
  {order:12,title:'Hive Forensics (AI Agents / Knolo)',category:'Open source',status:'listed',verified:true,checked:'2026-12-09',url:'https://github.com/HiveForensics-AI/knolo-core',urlLabel:'HiveForensics-AI/knolo-core',sources:[{label:'Knolo Core',url:'https://github.com/HiveForensics-AI/knolo-core'},{label:'Knolo Agents (Rust/TS)',url:'https://github.com/HiveForensics-AI/Knolo-Agents'},{label:'knolo.org',url:'https://knolo.org/'}],notes:'Hive Forensics AI: local-first Verifiable Knowledge Images for agents (knolo-core CLI + Knolo-Agents Rust runtime / TypeScript SDK)',strategy:'Ship high-signal PRs on knolo-core / Knolo-Agents (Rust/TS SDK tests, verifiable Knowledge Image adapters) and reuse as DFIR portfolio proof for Black Hat / CyberPeace.'},
  {order:13,title:'My portfolio',category:'Portfolio',status:'listed',verified:true,checked:'2026-12-09',url:'https://www.terishim.com',urlLabel:'terishim.com',sources:[{label:'terishim.com',url:'https://www.terishim.com'}],notes:'Personal portfolio website',strategy:'Keep 3 flagship systems/AI/security repos pinned above the fold with latency/benchmark metrics and live links — fellowship reviewers skim in <20 seconds.'},
  {order:14,title:'2027 Winter Online Hackathon | PecuLab Taiwan – Seattle Bridge',category:'Hackathon',status:'listed',verified:true,checked:'2026-12-09',url:'https://github.com/peculab',urlLabel:'github.com/peculab',sources:[{label:'PecuLab GitHub (NTNU)',url:'https://github.com/peculab'}],notes:'PecuLab (Prof. Pecu Tsai, NTNU) Taiwan–Seattle EduOpportunity & multi-agent projects; no separate 2027 public hackathon listing indexed — verify private invite link',strategy:'Inspect PecuLab’s public EduOpportunity multi-agent repos on github.com/peculab and confirm club/organizer invite access before allocating sprint time.'},
  {order:15,title:'SHAKTI BSV (Bluespec RISC-V)',category:'Hardware / RISC-V',status:'listed',verified:true,checked:'2026-12-09',url:'https://gitlab.com/shaktiproject',urlLabel:'gitlab.com/shaktiproject',sources:[{label:'SHAKTI GitLab',url:'https://gitlab.com/shaktiproject'},{label:'SHAKTI Processor (IIT Madras)',url:'https://shakti.org.in/'},{label:'SHAKTI Blog',url:'https://blogshakti.org.in/'}],notes:'Bluespec SystemVerilog (BSV) RTL open-source RISC-V cores (E/C/I-class), shakti-sdk, and shakti-linux by IIT Madras RISE Group',strategy:'Set up bsc + Verilator locally, build a peripheral example in shakti-sdk (gitlab.com/shaktiproject), and pair cleanly with Tiny Tapeout / Hackaday Prize.'},
  {order:16,title:'Starfield Labs AI Hackathons',category:'Hackathon',status:'listed',verified:true,checked:'2026-12-09',url:'https://starfieldlabs.ai/',urlLabel:'starfieldlabs.ai',sources:[{label:'Starfield Labs (formerly LabLab.ai)',url:'https://starfieldlabs.ai/'}],notes:'Agentic AI, Dark Factory multi-agent & AI game hackathons on Starfield Labs (formerly LabLab.ai); verify active challenge dates on portal',strategy:'Monitor starfieldlabs.ai for weekend Dark Factory multi-agent sprints where reusable tool-calling or memory harnesses ship fast.'},
  {order:17,title:'BOSS Challenge · Chaincode Bitcoin',category:'Fellowship',status:'listed',verified:true,checked:'2026-12-09',deadline:'2026-12-31',url:'https://bosschallenge.xyz/',urlLabel:'bosschallenge.xyz',sources:[{label:'Chaincode BOSS Challenge',url:'https://bosschallenge.xyz/'},{label:'Bitshala Portal',url:'https://app.bitshala.org'}],notes:'2027 cohort: Jan 11 – Feb 19, 2027 (apps close end of Dec 2026) · 6-week self-paced pipeline toward Bitcoin Core, BDK, LDK & rust-bitcoin',strategy:'Apply before Dec 31, clear every weekly test suite on time during Jan 11 – Feb 19, and convert completion into OpenSats grants or Summer of Bitcoin proposals.'},
  {order:18,title:'Halluminate Research Fellowship',category:'Fellowship',status:'listed',verified:true,checked:'2026-12-09',url:'https://halluminate.ai/experts',urlLabel:'halluminate.ai/experts',sources:[{label:'Halluminate Experts',url:'https://halluminate.ai/experts'}],notes:'4–6 month fellowship ($5,000/mo stipend + compute, data & weekly mentorship) building RL environments & benchmarks for frontier AI agents',strategy:'Pitch a scoped benchmark or multi-step RL verifier environment (code, forensics, or quantitative analysis) backed by reproducible baseline eval metrics.'}
];

export const nicheProPrograms = [
  {id:'mlh-spring-2027',title:'MLH Fellowship (Spring 2027)',domain:'Fellowship',funding:'$1,000–$5,000 educational stipend · 12 wks (~20 hrs/wk remote)',deadline:'2027-01-04',checked:'2026-12-09',url:'https://fellowship.mlh.io/',sources:[{label:'MLH Fellowship',url:'https://fellowship.mlh.io/'},{label:'MLH GitHub',url:'https://github.com/MLH-Fellowship'}],strategy:'Apply before Jan 4, 2027 (Spring batch Jan 25 – Apr 16); prior MLH Hackathon / Global Hack Week + clean GitHub code sample recommended.'},
  {id:'outreachy-may-2027',title:'Outreachy (May – Aug 2027 Cohort Prep)',domain:'Fellowship',funding:'$7,000 USD total ($3k + $4k) · 30 hrs/wk remote',deadline:'2027-02-01',checked:'2026-12-09',url:'https://www.outreachy.org/apply/',sources:[{label:'Outreachy Apply',url:'https://www.outreachy.org/apply/'},{label:'Outreachy Communities',url:'https://www.outreachy.org/communities/'}],strategy:'Dec 2026–Mar 2027 batch is underway; May 2027 community sign-ups run Jan–Feb 2027 and initial apps typically open Feb 2027.'},
  {id:'nlnet-ngi0',title:'NLnet / Open Internet Stack Grants',domain:'Systems & Infra',funding:'€5,000–€50,000+ R&D grants · odd-month deadlines (Jan 3, Mar 3, May 3, Jul 3, 2027 @ 12:00 CET)',deadline:'2027-01-03',checked:'2026-12-09',url:'https://nlnet.nl/',sources:[{label:'NLnet Foundation',url:'https://nlnet.nl/'},{label:'NGI Zero',url:'https://ngi-0.eu/'}],strategy:'Legacy NGI Zero funds closed mid-2026; target Open Internet Stack calls (3rd of odd months) with concrete systems, Mesa, or protocol milestones.'},
  {id:'sovereign-tech-fund',title:'Sovereign Tech Fund (STF)',domain:'Systems & Infra',funding:'€50,000+ soft minimum (up to €1M+) for critical FOSS maintenance & security',checked:'2026-12-09',url:'https://apply.sovereign.tech/',sources:[{label:'Sovereign Tech Fund',url:'https://sovereigntechfund.de/'},{label:'STF Apply Portal',url:'https://apply.sovereign.tech/'}],strategy:'Scope security hardening, testing, or maintenance milestones above €50k on foundational open-source infrastructure.'},
  {id:'rust-fellowship',title:'Rust Foundation Fellowships',domain:'Systems & Infra',funding:'6–12 mo fellowship (~$1,000/mo + travel/training)',checked:'2026-12-09',url:'https://rustfoundation.org/',sources:[{label:'Rust Foundation',url:'https://rustfoundation.org/'}],strategy:'Land consistent contributions in rustc, Cargo, or an official Rust working group first.'},
  {id:'opensats',title:'OpenSats (General & LTS Grants)',domain:'Bitcoin & Protocol',funding:'General Grants & Long-Term Support (LTS) for Bitcoin, Nostr & freedom-tech FOSS',checked:'2026-12-09',url:'https://opensats.org/apply',sources:[{label:'OpenSats Apply',url:'https://opensats.org/apply'},{label:'OpenSats',url:'https://opensats.org/'}],strategy:'Build a track record in Bitcoin/Nostr FOSS or security auditing before proposing a milestone grant.'},
  {id:'spiral-btc',title:'Spiral Bitcoin Grants',domain:'Bitcoin & Protocol',funding:'BTC grants for Bitcoin, Lightning & privacy-preserving open AI',checked:'2026-12-09',url:'https://spiral.xyz/',sources:[{label:'Spiral',url:'https://spiral.xyz/'}],strategy:'Pitch a tightly scoped wallet, Lightning, or open-source privacy AI deliverable.'},
  {id:'ethereum-epf',title:'Ethereum Protocol Fellowship (EPF)',domain:'Bitcoin & Protocol',funding:'Multi-month core protocol & client engineering fellowship',checked:'2026-12-09',url:'https://epf.wiki/',sources:[{label:'EPF Wiki',url:'https://epf.wiki/'}],strategy:'Work through the EPF Study Group materials and open an issue/PR on a core client repo.'},
  {id:'mats',title:'MATS (ML Alignment Theory Scholars)',domain:'AI & Research',funding:'$19,200 stipend ($6,400/mo · 12 wks) + $24,000 compute + housing, meals & travel',deadline:'2026-12-17',checked:'2026-12-09',url:'https://www.matsprogram.org/',sources:[{label:'MATS Program',url:'https://www.matsprogram.org/'}],strategy:'Summer 2027 applications open Dec 17, 2026 (Winter 2027 closed Sep 6); publish 1 reproducible interpretability, robustness, or eval mini-project first.'},
  {id:'anthropic-fellows',title:'Anthropic Fellows Program',domain:'AI & Research',funding:'$3,850/wk (~$61.6k–$65.4k / 4 mo full-time; GBP/EUR/CAD tiers) + ~$15,000/mo compute',checked:'2026-12-09',url:'https://alignment.anthropic.com/2025/announcing-anthropic-fellows-program/',sources:[{label:'Anthropic Alignment announcement',url:'https://alignment.anthropic.com/2025/announcing-anthropic-fellows-program/'},{label:'Anthropic Jobs',url:'https://www.anthropic.com/jobs'}],strategy:'Highlight public empirical ML systems, evals, or adversarial robustness artifacts.'},
  {id:'spar',title:'SPAR (Supervised Program for Alignment Research)',domain:'AI & Research',funding:'Part-time remote mentored research (5–40 hrs/wk) · approved compute covered (select paid tracks)',deadline:'2027-01-13',checked:'2026-12-09',url:'https://sparai.org',sources:[{label:'SPAR',url:'https://sparai.org'},{label:'SPAR Research Library',url:'https://library.sparai.org'}],strategy:'Spring 2027 opens Dec 16, 2026 & closes Jan 13, 2027 — ideal stepping stone alongside college.'},
  {id:'google-patch-rewards',title:'Google Patch Rewards & OSS VRP',domain:'Security & Bounty',funding:'$100–$15,000 tiers ($100–$500 one-liner, $2k/$7.5k mid, up to $15k high impact)',checked:'2026-12-09',url:'https://bughunters.google.com/about/rules/patch-rewards',sources:[{label:'Patch Rewards rules',url:'https://bughunters.google.com/about/rules/patch-rewards'},{label:'OSS VRP rules',url:'https://bughunters.google.com/about/rules/open-source'}],strategy:'OSS VRP product bug reports (Go/Angular/Protobuf) were paused due to AI spam — focus on proactive Patch Rewards PRs & fuzzing harnesses.'},
  {id:'trail-of-bits',title:'Trail of Bits Internships / Winternships',domain:'Security & Bounty',funding:'Mentor-guided Summer & 3–6 wk Winternship tracks (~$40/hr / ~$6.4k/mo historical)',checked:'2026-12-09',url:'https://trailofbits.com',sources:[{label:'Trail of Bits',url:'https://trailofbits.com'}],strategy:'Contribute to Trail of Bits OSS tools (Slither, Echidna) or publish binary/contract writeups before recruiting cycles.'},
  {id:'immunefi',title:'Immunefi (Solana & Web3 Bounties)',domain:'Security & Bounty',funding:'Protocol & Rust smart-contract bug bounties',checked:'2026-12-09',url:'https://immunefi.com/',sources:[{label:'Immunefi',url:'https://immunefi.com/'}],strategy:'Audit Rust-based Solana programs for account validation, signer, and logic flaws.'},
  {id:'superteam-earn',title:'Superteam Earn (Solana)',domain:'Bitcoin & Protocol',funding:'USDC/SOL technical bounties, grants & incubator fast-tracks',checked:'2026-12-09',url:'https://earn.superteam.fun/',sources:[{label:'Superteam Earn',url:'https://earn.superteam.fun/'}],strategy:'Win technical bounties first to build proof-of-work for Solana ecosystem grants.'},
  {id:'unitary-fund',title:'Unitary Foundation Microgrants',domain:'AI & Research',funding:'$4,000 USD equity-free cash microgrants for quantum OSS, tools & research',checked:'2026-12-09',url:'https://unitary.foundation/',sources:[{label:'Unitary Foundation',url:'https://unitary.foundation/'}],strategy:'No institutional affiliation needed — pitch a focused open-source quantum tool or benchmark.'}
];

export const proReadinessChecklist = [
  'Pin 2–3 high-leverage target programs in Catch-up Radar so deadlines stay front and center',
  'Keep terishim.com and GitHub pinned repos updated with 2–3 reproducible systems, AI, or security projects',
  'Ship 1 small, well-scoped upstream PR or issue reproduction before reaching out to mentors',
  'Use public community channels (CNCF Slack, Discord, Study Groups) instead of cold DMs when prohibited',
  'Track every submission, mentor reply, and status update weekly and export JSON/CSV backups'
];

export const programBriefs = {
  'Google Summer of Code':{
    summary:'Paid global open-source mentorship (~175h–350h; India PPP stipends typically scale ~$1,500–$6,000 USD base adjusted via Payoneer in 45% midterm + 55% final installments).',
    schedule:'Orgs apply Jan 19–Feb 3 · Accepted orgs announced Feb 19 · Discuss ideas Feb 19–Mar 15 · Proposals due Mar 16–31 · Coding May–Sep.',
    eligibility:'18+ years old, open to students & beginner FOSS developers globally (non-embargoed regions).',
    strategy:'Shortlist 2 orgs early via espionage.vercel.app/orgs (≥ 5 slots/yr), ship 2–3 tested PRs in Feb–early Mar before opening your proposal, get public mentor feedback on architecture/timeline, and respect channel rules (no unsolicited private DMs).',
    links:[
      {label:'summerofcode.withgoogle.com',url:'https://summerofcode.withgoogle.com/'},
      {label:'GSoC org analytics',url:'https://espionage.vercel.app/orgs'}
    ]
  },
  'Summer of Bitcoin':{
    summary:'Multi-stage global summer internship training university students in Bitcoin open-source code & design.',
    schedule:'Applications open early year (~Feb) → 4-week hands-on Bootcamp Challenge → Idea/Proposal phase → Summer project coding.',
    eligibility:'University students globally across Developer or Designer tracks.',
    strategy:'4-stage funnel strategy: pass screening with clean GitHub + systems/Bitcoin repo proof; crush every weekly Bootcamp challenge (tx parser/PSBT); pick 1 target org from SoB history and ship an upstream PR + milestone breakdown before proposal cutoff.',
    links:[
      {label:'summerofbitcoin.org',url:'https://www.summerofbitcoin.org/'},
      {label:'Bitshala cohorts',url:'https://app.bitshala.org'}
    ]
  },
  'MLH Fellowship':{
    summary:'12-week remote internship alternative in ~10-person Pods across Open Source, Software Engineering / Externship, SRE, and Web3 tracks (~20 hrs/wk, $1,000–$5,000 educational stipend).',
    schedule:'Spring 2027 deadline: Jan 4, 2027 (Batch: Jan 25 – Apr 16, 2027) · Summer: Jun–Aug (apps Feb–Apr) · Fall: Sep–Dec (apps Jun–Aug)',
    eligibility:'18+, non-embargoed countries, proficient coding sample on GitHub, and prior MLH Hackathon or Global Hack Week participation.',
    strategy:'Complete 1 MLH Global Hack Week / Devpost sprint first, submit your cleanest well-tested GitHub repo with clear setup docs + unit tests, and articulate collaborative code-review habits in interviews.',
    links:[
      {label:'fellowship.mlh.io',url:'https://fellowship.mlh.io/'},
      {label:'github.com/MLH-Fellowship',url:'https://github.com/MLH-Fellowship'}
    ]
  },
  'Outreachy':{
    summary:'Paid 12-week remote FOSS & open-science internships ($7,000 USD total: $3,000 after Feedback #1 + $4,000 after Feedback #3; 30 hrs/wk).',
    schedule:'Dec 2026–Mar 2027 cohort active (Dec 7 – Mar 8). Next May–Aug 2027 cohort: community sign-ups Jan–Feb 2027, project submissions Mar 2027, initial apps typically open Feb 2027.',
    eligibility:'Initial eligibility screening → Contribution period (small mentor-guided tasks/PRs) → Final project application.',
    strategy:'Pass initial essay screening with concrete examples of barriers + locked 30h/wk availability, then focus exclusively on 1–2 responsive communities (Rust, Servo, OTel, GNOME, OCaml) and log every merged contribution during the contribution window.',
    links:[
      {label:'outreachy.org',url:'https://www.outreachy.org/'},
      {label:'Apply guide',url:'https://www.outreachy.org/apply/'},
      {label:'Communities',url:'https://www.outreachy.org/communities/'}
    ]
  },
  'LFX Mentorship':{
    summary:'Paid 12-week Linux Foundation / CNCF / OpenSSF mentorships ($1,000–$6,600 USD PPP model post-Jul 2026 · 50% midterm + 50% final evaluation payouts).',
    schedule:'3 cohorts per year (Spring, Summer, Fall) with rolling project-specific deadlines on mentorship.lfx.linuxfoundation.org.',
    eligibility:'Students & first-time Linux Foundation mentees globally eligible per project listing.',
    strategy:'Focus on listed orgs (Layer5/Meshery, OpenSSF, etcd, Kyverno, WasmEdge, Jaeger): merge 1 bug fix or test improvement BEFORE term applications close, write a crisp cover letter citing PR links, and join public Slack/community calls.',
    links:[
      {label:'LFX Mentorship',url:'https://mentorship.lfx.linuxfoundation.org/'},
      {label:'CNCF Merge Forward',url:'https://community.cncf.io/merge-forward/'}
    ]
  },
  'Season of KDE':{
    summary:'Annual winter KDE outreach program (code + non-code: docs, UI, web, QA); awards €300–€1,000 cash prizes, certificates & swags.',
    schedule:'Mid-Dec to Mid-Jan application/proposal window · Early Jan selection · Jan–Mar 8–12 week mentorship period.',
    eligibility:'Open worldwide to beginners, students, and non-students alike.',
    strategy:'High-yield winter warm-up before GSoC: join KDE Matrix / mailing lists in December, solve 1 small bug/UI/docs fix in KDE (KEcoLab, Kdenlive, Plasma), and pitch a scoped 8-week SoK project.',
    links:[
      {label:'season.kde.org',url:'https://season.kde.org/'},
      {label:'KDE Invent',url:'https://invent.kde.org'}
    ]
  },
  'Regular open source contributions':{
    summary:'Continuous year-round upstream engineering building undeniable proof-of-work across systems, AI tooling, security & DevTools.',
    schedule:'Rolling weekly cadence · pick 2–3 core upstream repos per quarter.',
    eligibility:'No application gate — start directly via good-first-issues, fuzzers, benchmarks & reproductions.',
    strategy:'Avoid drive-by README edits: hunt flaky tests, missing benchmarks, security fuzz harnesses, or real bug reproductions, then convert maintainer trust into GSoC, LFX, NLnet, Sovereign Tech Fund, or Trail of Bits roles.',
    links:[
      {label:'AOSSIE Ell-ena',url:'https://github.com/AOSSIE-Org/Ell-ena'},
      {label:'OpenSSF GitHub',url:'https://github.com/ossf'}
    ]
  }
};

export const bugBountyStrategies = [
  {
    id:'juspay-vdp',
    title:'Juspay Vulnerability Disclosure Strategy',
    scope:'In-scope: Juspay & HyperPG production web domains/APIs explicitly listed in VDP · Out-of-scope: third-party vendors, DoS/DDoS, social engineering & live payment disruption.',
    strategy:'Focus strictly on non-destructive authorization boundaries: IDOR/BOLA on merchant/order state APIs, webhook signature validation bugs, payment callback replay/state-machine skips, and tenant isolation — always attach a crisp minimal PoC and business impact.'
  },
  {
    id:'oss-bounty-stack',
    title:'OSS Patch Rewards & Web3 Audit Strategy',
    scope:'Stack CodeHawks First Flights → Sherlock ($50k–$300k) → Cantina ($50k–$2M+) & Google Patch Rewards ($100–$15k).',
    strategy:'Traditional OSS VRP bug reports on Google products (Go/Angular/Protobuf) were paused for AI spam — prioritize proactive Patch Rewards security hardening PRs/fuzzing harnesses, and use invariant/differential testing on Rust/Solidity audit contests.'
  }
];

export const studyStrategies = [
  {
    id:'dsa-icpc-cadence',
    title:'DSA & Competitive Contests Strategy (ICPC / Hacker Cup / Quant)',
    cadence:'3×90-min timed pattern blocks + 1×5h weekend virtual regional set.',
    strategy:'Do not grind random easy problems: train graph shortest paths, DP on trees/DAGs, binary search on answer, and fast C++/Rust stress-testing harness debugging — directly converts into ICPC, Meta Hacker Cup, and WorldQuant BRAIN / IMC Prosperity rounds.'
  },
  {
    id:'academics-pow-bridge',
    title:'College Academics ↔ Fellowship & Lab Alignment Strategy',
    cadence:'Reserve 10–15 hrs/wk (Dec–Feb peak) around semester labs for applications & upstream PRs.',
    strategy:'Turn mandatory college mini-projects and electives into public portfolio artifacts: e.g., OS/Compilers labs → LFX/LLVM/SHAKTI RISC-V; Networks/Security → picoCTF/Patch Rewards/Black Hat scholarship; ML electives → SPAR/MATS/Halluminate reproducible evals.'
  }
];

export const researchCollaborations = [
  {
    id:'collab-mathilde',
    collaborator:'Mathilde',
    country:'France',
    title:'Research Paper Collaboration · Mathilde (France)',
    paperTitle:'Paper topic TBD — awaiting user details',
    venue:'Target venue & deadline TBD',
    status:'planning',
    verified:false,
    checked:'2026-12-09',
    strategy:'Confirm exact research question & paper title with Mathilde, set up shared Overleaf + reproducible code repository, lock baseline experiments early, and align target workshop/conference deadline (e.g. NeurIPS / USENIX / European lab fellowships).'
  },
  {
    id:'collab-sophia',
    collaborator:'Sophia',
    country:'France',
    title:'Research Paper Collaboration · Sophia (France)',
    paperTitle:'Paper topic TBD — awaiting user details',
    venue:'Target venue & deadline TBD',
    status:'planning',
    verified:false,
    checked:'2026-12-09',
    strategy:'Confirm exact research question & paper title with Sophia, set up shared Overleaf + experiment tracking repo, divide theorem/eval/ablation ownership cleanly, and align submission + student travel grant deadlines.'
  }
];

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
  row('iqoo','iQOO Builders Cup · India Edition','Reskilll','https://iqoobuilderscup.reskilll.com/',{apply:'2026-12-15',submit:'2026-12-20',note:'Idea submission Dec 8–15, prototype Dec 16–20, offline finale Dec 26–27, 2026. Teams of 1–3. Shared by CIT Centres of Excellence; the CIT form is internal tracking only.'}),
  row('ey-techathon','EY Techathon 7.0 · AI for a Billion Voices','Unstop','https://unstop.com/competitions/ey-techathon-70-ey-1839992',{apply:'2027-01-15',submit:'2027-01-17T23:59:00+05:30',note:'Opened Dec 9, 2026. Teams of 1–5, all UG disciplines. Register on Unstop; the CIT Google Form is internal tracking only.'}),
  row('contextcon','ContextCon: Remember Everything','HackerEarth','https://www.hackerearth.com/lp/challenges/contextcon',{submit:'2027-01-17T23:59:00-08:00',note:'Organizer date is Jan 17 Pacific time.'})
];

const ist = new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
const calendar = new Intl.DateTimeFormat('en-IN',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
const dateOnly = value => /^\d{4}-\d{2}-\d{2}$/.test(value);
export function isValidIsoDate(value) {
  if (!value) return true;
  if (!dateOnly(value)) return false;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) && new Date(parsed).toISOString().slice(0,10) === value;
}
export function displayDate(value) {
  if (!value) return '—';
  if (dateOnly(value) && !isValidIsoDate(value)) return String(value);
  const parsed = new Date(value);
  if (Number.isNaN(parsed.valueOf())) return String(value);
  if (dateOnly(value)) return calendar.format(parsed);
  return ist.format(parsed);
}
function deadlineTime(value) {
  if (!value) return Infinity;
  if (dateOnly(value) && !isValidIsoDate(value)) return Infinity;
  const parsed = new Date(dateOnly(value) ? value + 'T23:59:59+05:30' : value).valueOf();
  return Number.isFinite(parsed) ? parsed : Infinity;
}
export function nextAction(event) {
  return event.apply ?? event.submit;
}
export function formatCountdown(value, now = Date.now()) {
  if (!value) return '';
  const ts = deadlineTime(value);
  if (!Number.isFinite(ts)) return '';
  const diff = ts - now;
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
