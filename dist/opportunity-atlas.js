export const atlasTracks = [
  {id:'research-labs',name:'Research Labs & Academic',summary:'Funded undergraduate & masters research internships in India and abroad'},
  {id:'kernel-systems',name:'Kernel, Compilers & Deep Systems',summary:'OS kernels, compiler foundations, eBPF, Zephyr, Julia & BSD grants'},
  {id:'quant-trading',name:'Quant, Trading & Math Finance',summary:'Global algorithmic trading competitions, alpha research & exchange challenges'},
  {id:'competitions',name:'CTFs & Algorithmic Contests',summary:'Reverse engineering, ICPC, Meta Hacker Cup & ML competition prize pools'},
  {id:'security-audits',name:'Security Audits, Bounties & Red Teams',summary:'Competitive smart-contract audits, Google Patch Rewards & bug bounties'},
  {id:'speaking-writing',name:'CFPs & Paid Technical Writing',summary:'Conference talks, lightning sessions, and paid technical writing'},
  {id:'travel-grants',name:'Conference Travel Grants & Symposia',summary:'Student volunteer, financial aid, and conference travel scholarships'},
  {id:'founder-grants',name:'Micro-Grants & Venture Fellowships',summary:'Zero-to-one fast grants, early fellowships, and scout/seed tracks'},
  {id:'civic-public-goods',name:'Public Goods, GovTech & Seed Schemes',summary:'Digital public infrastructure, India gov grants, and civic OSS fellowships'},
  {id:'hardware-silicon',name:'Hardware, Space & RISC-V Silicon',summary:'Open-source ASIC shuttles, RISC-V cores, space data & hardware prizes'},
  {id:'compute-credits',name:'Cloud, GPU & OSS Credits',summary:'Free compute, DGX/cloud credits, developer packs, and hosting sponsorships'},
  {id:'creator-devrel',name:'Ambassador, DevRel & Builder Tracks',summary:'Campus experts, cloud builders, and ecosystem community programs'}
];

export const atlasOpportunities = [
  // Research Labs & Academic
  {
    id:'mitacs-globalink',
    track:'research-labs',
    title:'Mitacs Globalink Research Internship',
    benefitType:'Stipend / Fellowship',
    reward:'Fully funded 12-week Canadian university research (airfare, housing, stipend, insurance)',
    cadence:'Annual · opens ~Jul/Aug, closes mid-Sep for next summer',
    eligibility:['India-eligible','Students'],
    playbook:'Prepare faculty project preferences, transcript, and 2 academic recommendation letters by August.',
    url:'https://www.mitacs.ca/'
  },
  {
    id:'daad-wise',
    track:'research-labs',
    title:'DAAD WISE (Germany)',
    benefitType:'Stipend / Fellowship',
    reward:'2–3 month German research internship (monthly stipend, travel subsidy, insurance)',
    cadence:'Annual · historically closes ~Nov (verify active DAAD portal)',
    eligibility:['India-eligible','Students'],
    playbook:'Cold-email German university professors early (Aug–Oct) to secure an official invitation letter and keep CGPA ≥ 8.5/10.',
    url:'https://www.daad.de/'
  },
  {
    id:'cern-summer',
    track:'research-labs',
    title:'CERN Summer Student Programme (2027)',
    benefitType:'Stipend / Fellowship',
    reward:'94 CHF/calendar day tax-free net allowance + travel, health insurance & housing support (SUMM-2027 / SUM-OPENLAB-2027)',
    cadence:'Annual · closes Jan 21, 2027 @ 23:59 Geneva time',
    deadline:'2027-01-21',
    eligibility:['India-eligible','Students','Global Remote'],
    playbook:'Highlight systems/C++/Python/data engineering or openlab computing work; prepare CV + academic references well before Jan 21, 2027.',
    url:'https://careers.cern/'
  },
  {
    id:'iasc-insa-nasi',
    track:'research-labs',
    title:'IASc–INSA–NASI Summer Research Fellowship',
    benefitType:'Stipend / Fellowship',
    reward:'2-month paid research project at Indian academies (monthly stipend + entitled round-trip AC rail fare)',
    cadence:'Annual · 2027 window closed Nov 30, 2026 (LoRs thru early Jan; results Mar–Apr 2027)',
    eligibility:['India-eligible','Students'],
    playbook:'Shortlist Academy Fellows working in systems, AI, or security on web-apps.ias.ac.in and prepare a focused 250-word research writeup for the next cycle.',
    url:'https://www.ias.ac.in/'
  },
  {
    id:'eth-ssrf',
    track:'research-labs',
    title:'ETH Zurich Student Summer Research Fellowship',
    benefitType:'Stipend / Fellowship',
    reward:'CHF 4,000 stipend for 2 months in Zurich (July–Aug) + full round-trip travel & visa reimbursement',
    cadence:'Annual · fixed two-month CS fellowship (typically closes mid-Dec for next summer)',
    eligibility:['India-eligible','Students'],
    playbook:'Strong systems, graphics, security, or ML open-source repos help match CS faculty groups at inf.ethz.ch.',
    url:'https://inf.ethz.ch/studies/summer-research-fellowship/'
  },
  {
    id:'summer-epfl',
    track:'research-labs',
    title:'Summer@EPFL Research Internship',
    benefitType:'Stipend / Fellowship',
    reward:'CHF 3,200–4,000 living stipend (or CHF 3,600 + housing + up to CHF 1,000 travel in Life Sciences SRP) · 2–3 months',
    cadence:'Annual · typically closes Jan/Feb for May–Sep research stays',
    eligibility:['India-eligible','Students'],
    playbook:'Match directly with an EPFL IC/SCITAS/AI lab and demonstrate independent code or research artifacts.',
    url:'https://summer.epfl.ch/'
  },
  {
    id:'oist-internship',
    track:'research-labs',
    title:'OIST Research Internship (Japan)',
    benefitType:'Stipend / Fellowship',
    reward:'JPY 2,400 per working day + furnished housing, flights & local commuting coverage (4–6 months)',
    cadence:'Biannual calls · Spring & Autumn cohorts in Okinawa',
    eligibility:['India-eligible','Students'],
    playbook:'Highlight autonomous agents, computational neuroscience, or systems engineering work for 4–6 month lab placements.',
    url:'https://www.oist.jp/admissions/research-internship'
  },
  {
    id:'iitk-surge',
    track:'research-labs',
    title:'IIT Kanpur SURGE Summer Research',
    benefitType:'Stipend / Fellowship',
    reward:'₹16,000 Institute Funded stipend (~8–10 wks May–July; non-IITK CPI ≥ 8.5 eligible)',
    cadence:'Annual · registration typically closes ~Feb 22 (May 11 – July 11 cohort)',
    eligibility:['India-eligible','Students'],
    playbook:'Target IITK systems, security, or compilers labs early in January and prepare faculty endorsement.',
    url:'https://surge.iitk.ac.in/'
  },

  // Kernel, Compilers & Deep Systems
  {
    id:'lfx-kernel-systems',
    track:'kernel-systems',
    title:'LFX Mentorship (Linux Kernel, eBPF, Zephyr, QEMU)',
    benefitType:'Stipend / Fellowship',
    reward:'$1,000–$6,600 USD PPP-adjusted stipend (post-Jul 2026 terms · paid in 2 equal midterm/final installments)',
    cadence:'3 terms/yr (Spring, Summer, Fall) · apply per project term',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Land small patches in CNCF/LF repos (OpenSSF, Meshery, eBPF, Zephyr) before the term opens.',
    url:'https://mentorship.lfx.linuxfoundation.org/'
  },
  {
    id:'llvm-foundation',
    track:'kernel-systems',
    title:'LLVM Foundation (GSoC & Compiler Projects)',
    benefitType:'Stipend / Fellowship',
    reward:'GSoC PPP stipend (175h medium / 350h large) + direct compiler & MLIR mentorship',
    cadence:'Annual · follows Google Summer of Code spring timeline',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Solve beginner LLVM / Clang / MLIR issues on GitHub and ask for review on Discourse.',
    url:'https://llvm.org/'
  },
  {
    id:'julia-jsoc',
    track:'kernel-systems',
    title:'Julia Season of Contributions (JSoC)',
    benefitType:'Stipend / Fellowship',
    reward:'Funded seasonal open-source contributions across SciML, compilers & scientific GPU computing',
    cadence:'Annual / seasonal · paired with GSoC & JSoC summer tracks',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Submit an RFC or benchmark PR to FluxML, SciML, or Julia Base before drafting your project proposal.',
    url:'https://julialang.org/'
  },
  {
    id:'freebsd-grants',
    track:'kernel-systems',
    title:'FreeBSD Foundation Project Grants',
    benefitType:'Micro-Grant',
    reward:'Milestone-based R&D grants for kernel subsystems, drivers, virtualization & security',
    cadence:'Rolling · submit structured technical scope & deliverables',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Start with FreeBSD GSoC or bug fixes, then propose scoped kernel/tooling improvements.',
    url:'https://freebsdfoundation.org/'
  },

  // Quant, Trading & Math Finance
  {
    id:'worldquant-iqc',
    track:'quant-trading',
    title:'WorldQuant BRAIN International Quant Championship',
    benefitType:'Cash / Prize',
    reward:'$100,000 USD global prize pool ($20,000 1st place team) + BRAIN Research Consultant evaluation',
    cadence:'Annual · Stage 1 online qualifiers → National/Global Finals',
    eligibility:['India-eligible','Students','Global Remote'],
    playbook:'Sign up on worldquantbrain.com, test Fast Expression alphas cleanly out-of-sample, and qualify for paid consultant fees.',
    url:'https://worldquantbrain.com'
  },
  {
    id:'imc-prosperity',
    track:'quant-trading',
    title:'IMC Prosperity Global Trading Challenge',
    benefitType:'Cash / Prize',
    reward:'$50,000 USD prize pool ($25k 1st, $10k 2nd, $5k 3rd, $3.5k 4th, $1.5k 5th + $5k manual top)',
    cadence:'Annual · spring semester multi-round simulated exchange (~Apr)',
    eligibility:['India-eligible','Students','Global Remote'],
    playbook:'Build a fast Python market-maker & arbitrage backtester; track both algorithmic and manual trading rounds.',
    url:'https://prosperity.imc.com'
  },
  {
    id:'optiver-rtg',
    track:'quant-trading',
    title:'Optiver Ready Trader Go',
    benefitType:'Cash / Prize',
    reward:'First prize €30,000 (EU/UK) / up to AUD $50,000 (APAC) + fast-track Optiver recruiting',
    cadence:'Annual · regional editions (check active India / APAC eligibility)',
    eligibility:['Students','Global Remote'],
    playbook:'Write deterministic Python autotrader bots managing inventory risk against Optiver’s simulated order book.',
    url:'https://readytradergo.optiver.com'
  },
  {
    id:'jane-street-etc',
    track:'quant-trading',
    title:'Jane Street Electronic Trading Challenge & Fellowships',
    benefitType:'Cash / Prize',
    reward:'Team cash prizes in day-long simulated markets (+ $50k + tuition Graduate Research Fellowship)',
    cadence:'Seasonal · regional & virtual campus competitions',
    eligibility:['India-eligible','Students','Global Remote'],
    playbook:'Practice Jane Street Puzzles & TCP/JSON market-making bots in Python/OCaml ahead of campus ETC events.',
    url:'https://www.janestreet.com/'
  },

  // CTFs & Competitions
  {
    id:'flare-on',
    track:'competitions',
    title:'Flare-On Challenge (Mandiant / Google Cloud)',
    benefitType:'Cash / Prize',
    reward:'Hall of Fame + limited-edition reverse engineering prize gear (no cash)',
    cadence:'Annual · autumn reverse-engineering puzzle series',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Practice x86-64/ARM binary disassembly, Python scripting, and unpacking on prior Flare-On archives.',
    url:'https://flare-on.com'
  },
  {
    id:'picoctf',
    track:'competitions',
    title:'picoCTF (CyLab Security Academy)',
    benefitType:'Cash / Prize',
    reward:'Student prize pools + free year-round Challenge Library (binary, web, crypto, forensics)',
    cadence:'Year-round Challenge Library & mini-events (2027 flagship dates TBA)',
    eligibility:['India-eligible','Students','Global Remote'],
    playbook:'Use picoGym / Challenge Library for binary exploitation, web, crypto, and forensics warmups alongside Hive Forensics.',
    url:'https://picoctf.org'
  },
  {
    id:'icpc',
    track:'competitions',
    title:'ICPC (International Collegiate Programming Contest)',
    benefitType:'Cash / Prize',
    reward:'World Finals medals ($15k champion, $7.5k gold, $6k silver, $3k bronze) + regional prestige',
    cadence:'2026 World Finals: Apr 4–9, 2027 (Dubai) · 2027 cycle provisionally Sep 2027',
    eligibility:['India-eligible','Students'],
    playbook:'Form a 3-person college team and run timed 5-hour virtual regional sets weekly.',
    url:'https://icpc.global/'
  },
  {
    id:'kaggle-featured',
    track:'competitions',
    title:'Kaggle Featured & Research Competitions',
    benefitType:'Cash / Prize',
    reward:'$10,000–$50,000+ cash pools on sponsored ML/AI tracks',
    cadence:'Rolling · active competitions year-round',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Enter 1 active benchmark or agent/eval competition aligned with Halluminate RL work and publish clean notebooks.',
    url:'https://www.kaggle.com/competitions'
  },
  {
    id:'meta-hacker-cup',
    track:'competitions',
    title:'Meta Hacker Cup',
    benefitType:'Cash / Prize',
    reward:'$20,000 USD 1st place ($10k 2nd, $5k 3rd, top 25 payouts $200–$3k + T-shirt awards)',
    cadence:'Annual · Qualification thru Finals (autumn/winter)',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Practice timed 3-hour local-execution C++/Rust stress-testing workflows alongside ICPC regional prep.',
    url:'https://www.facebook.com/codingcompetitions/hacker-cup'
  },

  // Security Audits, Bounties & Red Teams
  {
    id:'cantina-audits',
    track:'security-audits',
    title:'Cantina Audit Competitions & Megacomps',
    benefitType:'Cash / Prize',
    reward:'$50,000–$2M+ competition pools & $5M–$15.5M continuous bounty listings (Uniswap, Coinbase)',
    cadence:'Rolling · continuous high-value security competitions',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Focus on deep EVM/Solana/Rust invariant writing, differential fuzzing, and clean PoC writeups.',
    url:'https://cantina.xyz/'
  },
  {
    id:'sherlock-audits',
    track:'security-audits',
    title:'Sherlock Audit Contests',
    benefitType:'Cash / Prize',
    reward:'$50,000–$300,000 per 7–30 day smart-contract security contest',
    cadence:'Rolling · weekly public & senior-gated contests',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Build a track record finding High/Medium state-accounting bugs in Solidity/Foundry protocols.',
    url:'https://sherlock.xyz/'
  },
  {
    id:'codehawks-audits',
    track:'security-audits',
    title:'Cyfrin CodeHawks Competitive Audits',
    benefitType:'Cash / Prize',
    reward:'Smart contract audit prize pools + beginner-friendly "First Flights" tracks',
    cadence:'Rolling · recurring weekly audit sprints',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Use First Flights as low-barrier weekly security reps before entering high-pool Cantina/Sherlock events.',
    url:'https://codehawks.cyfrin.io'
  },
  {
    id:'google-patch-rewards-atlas',
    track:'security-audits',
    title:'Google Patch Rewards (OSS Hardening)',
    benefitType:'Cash / Prize',
    reward:'$100–$15,000 cash tiers ($100–$500 one-liner, $2k/$7.5k intermediate, up to $15k high impact)',
    cadence:'Rolling · traditional OSS VRP product reports paused; Patch Rewards active',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Submit proactive fuzzing harnesses, sanitizer coverage, or memory-safety hardening PRs to in-scope OSS.',
    url:'https://bughunters.google.com/about/rules/patch-rewards'
  },

  // CFPs & Technical Writing
  {
    id:'indiafoss-cfp',
    track:'speaking-writing',
    title:'IndiaFOSS / FOSS United CFP',
    benefitType:'CFP / Travel',
    reward:'Speaker pass + community visibility across India’s flagship FOSS conference',
    cadence:'Annual conference + regional city meetups year-round',
    eligibility:['India-eligible','Open Source'],
    playbook:'Pitch a concrete 20-minute talk on your GSoC/SoB/LFX/systems work or submit a regional meetup lightning talk.',
    url:'https://fossunited.org/'
  },
  {
    id:'kubecon-cfp',
    track:'speaking-writing',
    title:'KubeCon + CloudNativeCon CFP (CNCF)',
    benefitType:'CFP / Travel',
    reward:'Complimentary speaker badge + CNCF diversity/need-based travel scholarship eligibility',
    cadence:'Biannual (EU & NA/India KubeCon cycles)',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Co-submit a maintainer/contributor case study from Meshery/Layer5/OpenSSF or Merge Forward Buddy cohorts.',
    url:'https://events.linuxfoundation.org/'
  },
  {
    id:'do-write-donations',
    track:'speaking-writing',
    title:'DigitalOcean Write for DOnations',
    benefitType:'Cash / Prize',
    reward:'$400 cash payout per published tutorial + matching tech non-profit donation',
    cadence:'Rolling · submit article pitch anytime',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Pitch a practical systems, Docker/containers, Linux, or PostgreSQL tutorial with a clear outline.',
    url:'https://www.digitalocean.com/community/pages/write-for-donations'
  },
  {
    id:'lwn-articles',
    track:'speaking-writing',
    title:'LWN.net Freelance Technical Articles',
    benefitType:'Cash / Prize',
    reward:'$400+ per accepted article (higher tiers for recurring contributors) on Linux kernel & FOSS',
    cadence:'Rolling · pitch well-researched Linux / systems deep-dives',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Pitch deep, evidence-backed articles on kernel internals, tooling, Mesa, or Linux security developments.',
    url:'https://lwn.net/'
  },

  // Conference Travel Grants & Symposia
  {
    id:'neurips-aid',
    track:'travel-grants',
    title:'NeurIPS Financial Assistance & Student Volunteer',
    benefitType:'CFP / Travel',
    reward:'Complimentary registration + prepaid hotel/support (Volunteers refunded full reg after ~8h shifts)',
    cadence:'Annual · autumn application prior to December conference',
    eligibility:['India-eligible','Students'],
    playbook:'Apply early for Financial Aid if presenting workshop/main papers or apply for Student Volunteer refund track.',
    url:'https://neurips.cc/'
  },
  {
    id:'usenix-grants',
    track:'travel-grants',
    title:'USENIX Student Grants (Security, OSDI, NSDI)',
    benefitType:'CFP / Travel',
    reward:'Travel, hotel & registration grants for students at USENIX systems & security symposia',
    cadence:'Per-conference · USENIX Security, NSDI, OSDI, FAST cycles',
    eligibility:['India-eligible','Students'],
    playbook:'Publish a poster, workshop paper, or FOSS security tool demo at USENIX Security/OSDI and apply for travel aid.',
    url:'https://www.usenix.org/'
  },
  {
    id:'blackhat-scholarship',
    track:'travel-grants',
    title:'Black Hat Student Scholarship Program',
    benefitType:'CFP / Travel',
    reward:'Complimentary Black Hat Briefings pass (live or on-demand) for 18+ full-time university students',
    cadence:'Annual · USA, Europe & Asia conference scholarship rounds',
    eligibility:['India-eligible','Students'],
    playbook:'Prepare valid college enrollment proof + crisp essay showing CTF, DFIR (Hive Forensics), or Patch Rewards work.',
    url:'https://www.blackhat.com/'
  },
  {
    id:'cncf-dankohn-travel',
    track:'travel-grants',
    title:'CNCF Dan Kohn Travel & Diversity Scholarships',
    benefitType:'CFP / Travel',
    reward:'Complimentary conference pass + travel/lodging stipend for underrepresented/financial-need contributors',
    cadence:'Per-event · KubeCon + CloudNativeCon EU, NA & India cycles',
    eligibility:['India-eligible','Students','Open Source'],
    playbook:'Stack upstream PRs in Meshery/Layer5/OpenSSF with KubeCon India or EU travel scholarship applications.',
    url:'https://events.linuxfoundation.org/'
  },

  // Micro-Grants & Venture Fellowships
  {
    id:'emergent-ventures',
    track:'founder-grants',
    title:'Emergent Ventures (India / Mercatus Center)',
    benefitType:'Micro-Grant',
    reward:'Project-specific flexible micro-grants & fellowships (no fixed minimum or cap)',
    cadence:'Rolling · select India under affected region in Mercatus portal',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Write a crisp 1-page moonshot pitch showing proof-of-work and exactly what the grant unlocks.',
    url:'https://mercatus.org/emergent-ventures'
  },
  {
    id:'1517-medici',
    track:'founder-grants',
    title:'1517 Fund Medici Grants',
    benefitType:'Micro-Grant',
    reward:'$1,000 micro-grants for young makers, scientists, and builders',
    cadence:'Rolling · year-round',
    eligibility:['India-eligible','Students','Global Remote'],
    playbook:'Pitch an ambitious hardware, open-source tool, or research prototype outside standard coursework.',
    url:'https://1517fund.com/'
  },
  {
    id:'github-sponsors',
    track:'founder-grants',
    title:'GitHub Sponsors',
    benefitType:'Micro-Grant',
    reward:'Recurring community & corporate maintainer sponsorships',
    cadence:'Rolling · activate once you ship used OSS packages/tools',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Package your reusable tools/libraries cleanly with docs and enable GitHub Sponsors on your profile.',
    url:'https://github.com/sponsors'
  },
  {
    id:'gradcapital-india',
    track:'founder-grants',
    title:'gradCapital ($40k Seed + Atomic Grants)',
    benefitType:'Micro-Grant',
    reward:'$40,000 cheque (4% equity + 4-wk Bengaluru cohort) + $1,000–$5,000 no-equity atomic explorer grants',
    cadence:'Rolling · India-focused college builder fund',
    eligibility:['India-eligible','Students'],
    playbook:'Pitch an ambitious R&D prototype (AI infra, RISC-V, robotics, or dev tools) for a fast atomic grant first.',
    url:'https://www.gradcapital.in'
  },
  {
    id:'south-park-commons',
    track:'founder-grants',
    title:'South Park Commons (SPC) Founder Fellowship',
    benefitType:'Stipend / Fellowship',
    reward:'$1M total ($400k upfront for 7% SAFE + $600k guaranteed in next round + up to $1M credits/perks)',
    cadence:'Biannual cohorts · "-1 to 0" technical explorers',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Ideal once moving from deep technical research/hackathons into exploring a high-conviction startup.',
    url:'https://www.southparkcommons.com'
  },
  {
    id:'z-fellows',
    track:'founder-grants',
    title:'Z Fellows Accelerator',
    benefitType:'Stipend / Fellowship',
    reward:'$10,000 stipend/optional investment ($1B cap) + 1-week intensive founder cohort',
    cadence:'Rolling cohorts · rapid builder sprint',
    eligibility:['India-eligible','Students','Global Remote'],
    playbook:'Show unusual velocity shipping open-source systems or frontier prototypes in days, not months.',
    url:'https://www.zfellows.com'
  },
  {
    id:'ef-india',
    track:'founder-grants',
    title:'Entrepreneur First (EF India · Bengaluru)',
    benefitType:'Stipend / Fellowship',
    reward:'INR 360,000 equity-free FORM stipend (pre-team) → $125,000 post-money SAFE (8% equity) on IC selection',
    cadence:'Biannual Bengaluru cohorts · zero equity taken unless company forms',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Strong path if graduating into deep tech; join with high-spike AI/systems/security engineering edge.',
    url:'https://www.joinef.com/'
  },
  {
    id:'y-combinator-spring-2027',
    track:'founder-grants',
    title:'Y Combinator (Spring / Summer / Fall 2027 Batches)',
    benefitType:'Stipend / Fellowship',
    reward:'$500,000 USD ($125k for 7% post-money SAFE + $375k uncapped MFN SAFE) · SF in-person',
    cadence:'Spring 2027 deadline: Feb 15, 2027 (Demo Day Jun 16) · Summer: Apr 26 · Fall: Jul 26',
    deadline:'2027-02-15',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Rolling reviews ahead of Feb 15 cutoff: ship a live product, crisp 1-minute founder demo video, and clear evidence of technical speed & user pull.',
    url:'https://www.ycombinator.com/'
  },
  {
    id:'yc-work-at-a-startup',
    track:'founder-grants',
    title:'Y Combinator · Work at a Startup (SWE & Internships)',
    benefitType:'Stipend / Fellowship',
    reward:'Direct engineering & internship openings across funded YC startups (one profile → 100s of startups)',
    cadence:'Rolling · active software engineering & internship openings year-round',
    eligibility:['India-eligible','Students','Global Remote'],
    playbook:'Keep one unified Work at a Startup profile synced with terishim.com and pinned systems/AI repositories for direct founder outreach.',
    url:'https://www.workatastartup.com/jobs?job_types=internship&roles=sw_eng'
  },
  {
    id:'a16z-speedrun',
    track:'founder-grants',
    title:'a16z Speedrun Accelerator',
    benefitType:'Stipend / Fellowship',
    reward:'Up to $1,000,000 ($500k for 10% SAFE + $500k follow-on) + $10M+ cloud/AI/software partner perks',
    cadence:'SR008 residency Feb 1 – Apr 18, 2027 (closed Nov 1, 2026) · rolling review for next 2027 cycle',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Build a category-defining AI infra, developer tool, or interactive software product and apply early for the next 2027 residency review.',
    url:'https://speedrun.a16z.com'
  },
  {
    id:'a16z-alpha-fellowship',
    track:'founder-grants',
    title:'a16z Speedrun Alpha Fellowship & Talent Track',
    benefitType:'Stipend / Fellowship',
    reward:'Founder Track: up to $250k + auto Speedrun final interview · Talent Track: a16z portfolio roles (171k+ network)',
    cadence:'Rolling · for technical students, dropouts & recent grads (pre-idea / pre-team welcome)',
    eligibility:['India-eligible','Students','Global Remote'],
    playbook:'Ideal student entry point into Andreessen Horowitz: pitch hackathon/OSS prototypes for Founder Track or join portfolio startups via Talent Track.',
    url:'https://speedrun.a16z.com'
  },

  // Public Goods, GovTech & Seed Schemes
  {
    id:'c4gt-dmp',
    track:'civic-public-goods',
    title:'Code for GovTech (C4GT) Dedicated Mentoring Program',
    benefitType:'Stipend / Fellowship',
    reward:'₹1,00,000 stipend for 3-month summer coding (June–Sep) on India Digital Public Goods',
    cadence:'Annual · projects open ~April, apps close mid-May, coding June 10 – Sep 10',
    eligibility:['India-eligible','Students','Open Source'],
    playbook:'Contribute PRs early to Sunbird, Beckn, BHASHINI, or ABDM open-source DPG repositories.',
    url:'https://codeforgovtech.in/'
  },
  {
    id:'startup-india-sisfs',
    track:'civic-public-goods',
    title:'Startup India Seed Fund Scheme (SISFS)',
    benefitType:'Micro-Grant',
    reward:'Up to ₹20 Lakhs non-dilutive PoC/prototype grant + up to ₹50 Lakhs debt/convertible debentures',
    cadence:'Rolling · apply via DPIIT-recognized incubators',
    eligibility:['India-eligible'],
    playbook:'Pair a DPIIT-recognized college TBI/incubator (e.g., IITM Pravartak or Villgro) with hardware/AI prototypes.',
    url:'https://www.startupindia.gov.in/'
  },
  {
    id:'mozilla-fellowships',
    track:'civic-public-goods',
    title:'Mozilla Fellowships & Public-Interest Tech Grants',
    benefitType:'Stipend / Fellowship',
    reward:'Up to $125,000 12-month fellowships ($100k stipend + $25k project budget) + targeted open AI grants',
    cadence:'Annual / seasonal thematic calls',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Focus proposals on verifiable AI agents, browser/open web infrastructure, or trustworthy open-source tooling.',
    url:'https://foundation.mozilla.org/'
  },

  // Hardware, RISC-V & Silicon
  {
    id:'tiny-tapeout',
    track:'hardware-silicon',
    title:'Tiny Tapeout (Open ASIC Shuttle)',
    benefitType:'Micro-Grant',
    reward:'Multi-project wafer fabrication on SkyWater 130nm / IHP 130nm / GF nodes (priced per tile)',
    cadence:'2027 shuttles targeted: TTIHP27a (~Mar 2027), TTGF27a (~Apr 2027), TTSKY27a (~May 2027)',
    eligibility:['India-eligible','Students','Global Remote','Open Source'],
    playbook:'Simulate a compact Verilog accelerator or RISC-V peripheral and check live tile prepurchase at app.tinytapeout.com/prepurchase.',
    url:'https://tinytapeout.com/'
  },
  {
    id:'shakti-riscv',
    track:'hardware-silicon',
    title:'Shakti Processor (IIT Madras / RISE)',
    benefitType:'Stipend / Fellowship',
    reward:'Open-source Bluespec (BSV) RISC-V cores (E/C/I-class), shakti-sdk & shakti-linux',
    cadence:'Ongoing · open-source repos on gitlab.com/shaktiproject',
    eligibility:['India-eligible','Students','Open Source'],
    playbook:'Inspect E/C/I-class RTL and SDK on gitlab.com/shaktiproject and pair with Hack ShaktiDB / IITM Pravartak systems work.',
    url:'https://gitlab.com/shaktiproject'
  },
  {
    id:'hackaday-prize',
    track:'hardware-silicon',
    title:'Hackaday Prize',
    benefitType:'Cash / Prize',
    reward:'Annual global open-source hardware engineering prizes',
    cadence:'Annual · multi-round hardware build challenge',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Document build logs, schematics, and open firmware weekly on Hackaday.io (pairs well with PCBWay contest).',
    url:'https://hackaday.io/prize'
  },
  {
    id:'nasa-space-apps',
    track:'hardware-silicon',
    title:'NASA International Space Apps Challenge',
    benefitType:'CFP / Travel',
    reward:'Global Nominee/Winner aerospace prestige + invited NASA Center launch/engineering visit (~10 global winners)',
    cadence:'Annual · autumn 48-hour global hackathon (online & local hubs)',
    eligibility:['India-eligible','Students','Global Remote','Open Source'],
    playbook:'Combine Earth-observation open datasets with custom edge/GIS/agent pipelines and crisp 30-sec telemetry demos.',
    url:'https://www.spaceappschallenge.org/'
  },

  // Cloud, GPU & OSS Credits
  {
    id:'github-student-pack',
    track:'compute-credits',
    title:'GitHub Student Developer Pack',
    benefitType:'Compute / Credits',
    reward:'Free GitHub Copilot, cloud credits, domains, and developer tooling',
    cadence:'Rolling · verify college student ID anytime',
    eligibility:['India-eligible','Students'],
    playbook:'Verify your university email/ID to unlock free hosting, domains, and dev tools for portfolio & hackathons.',
    url:'https://education.github.com/pack'
  },
  {
    id:'google-cloud-edu',
    track:'compute-credits',
    title:'Google Cloud for Education & Research Credits',
    benefitType:'Compute / Credits',
    reward:'Up to $5,000 USD Research Credits (faculty/postdoc/non-profit), $1,000 PhD, $50/student Edu grants & 200 Google Skills credits',
    cadence:'Rolling · apply per course or research project',
    eligibility:['India-eligible','Students'],
    playbook:'Use faculty/course sponsorship for GPU/TPU research workloads or RL benchmark runs.',
    url:'https://cloud.google.com/edu'
  },
  {
    id:'aws-activate',
    track:'compute-credits',
    title:'AWS Activate',
    benefitType:'Compute / Credits',
    reward:'$1,000 USD Founders tier credits (up to $5,000 for select startups) + technical support',
    cadence:'Rolling · apply once incorporating or joining a partner incubator',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Pair with AWS Builder Center account and incubator cohorts (like Villgro Climate Tech) for credit tiers.',
    url:'https://aws.amazon.com/activate'
  },
  {
    id:'vercel-oss',
    track:'compute-credits',
    title:'Vercel Open Source Program',
    benefitType:'Compute / Credits',
    reward:'$3,600 in Vercel platform credits + ecosystem partner perks for OSS maintainers',
    cadence:'Rolling · cohort-based reviews',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Apply once an open-source project you maintain has active community usage and public docs.',
    url:'https://vercel.com/open-source-program'
  },
  {
    id:'cloudflare-alexandria',
    track:'compute-credits',
    title:'Cloudflare Project Alexandria (OSS Sponsorship)',
    benefitType:'Compute / Credits',
    reward:'Recurring annual Cloudflare Pro/Business/Enterprise credits (Workers, Pages, R2 & Zero Trust)',
    cadence:'Rolling · open-source infrastructure sponsorship',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Apply once maintaining active public OSS infrastructure/docs needing CDN, Workers, or R2 hosting.',
    url:'https://www.cloudflare.com/'
  },
  {
    id:'modal-academics',
    track:'compute-credits',
    title:'Modal for Academics',
    benefitType:'Compute / Credits',
    reward:'Serverless GPU/container compute credits (historically up to $10,000) for academic ML & research labs',
    cadence:'Rolling · apply with .edu / academic lab project details',
    eligibility:['India-eligible','Students','Global Remote'],
    playbook:'Use for batch LLM evals, RL rollouts, or Python GPU workloads requiring fast cold starts.',
    url:'https://modal.com/'
  },
  {
    id:'nvidia-inception',
    track:'compute-credits',
    title:'NVIDIA Inception Program',
    benefitType:'Compute / Credits',
    reward:'Zero-equity partner cloud & NVIDIA DGX Cloud credits, preferred GPU pricing & investor intros',
    cadence:'Rolling · open to early-stage AI/accelerated-computing startups',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Enroll once packaging any hackathon/research prototype into an AI product or registered startup.',
    url:'https://www.nvidia.com/en-us/startups/'
  },

  // Ambassador, DevRel & Builder Tracks
  {
    id:'github-campus-experts',
    track:'creator-devrel',
    title:'GitHub Campus Experts',
    benefitType:'CFP / Travel',
    reward:'Speaker/leadership training, campus event sponsorships & direct GitHub community support (1+ yr to grad)',
    cadence:'Annual / seasonal · opens historically around July (requires Student Pack verified)',
    eligibility:['India-eligible','Students'],
    playbook:'Run local FOSS workshops (GSoC/PBWoC/Linux) on campus and verify your GitHub Student Pack >6 months in advance.',
    url:'https://education.github.com/experts'
  },
  {
    id:'aws-community-builders',
    track:'creator-devrel',
    title:'AWS Community Builders',
    benefitType:'Compute / Credits',
    reward:'~$500 promotional AWS credits + AWS certification exam discounts + product team previews',
    cadence:'Biannual / annual application windows · requires technical blogs, OSS, talks, or videos',
    eligibility:['India-eligible','Global Remote'],
    playbook:'Publish 2+ hands-on AWS Amplify/Builder Center/Bedrock articles first — stacks cleanly with Amplify Hackathon.',
    url:'https://builder.aws.com'
  },
  {
    id:'hf-oss-containers',
    track:'creator-devrel',
    title:'Hugging Face Containers & Docker Spaces Track',
    benefitType:'Compute / Credits',
    reward:'OCI Container Repos (cr.hf.co), Docker Spaces hosting & HF open-source ecosystem visibility',
    cadence:'Rolling · open-source model/agent packaging & community grants',
    eligibility:['India-eligible','Global Remote','Open Source'],
    playbook:'Ship lightweight Rust/Python agent or Knolo containers directly on cr.hf.co with reproducible Dockerfiles.',
    url:'https://huggingface.co/docs/hub/containers'
  }
].map(item => ({
  ...item,
  checked:'2026-12-09',
  sources:[{label:item.url.replace(/^https?:\/\/(?:www\.)?/,'').replace(/\/$/,''),url:item.url}]
}));

export function validateAtlasCatalog(tracks = atlasTracks, items = atlasOpportunities) {
  const errors = [];
  const trackIds = new Set();
  for (const track of tracks) {
    if (!track?.id || !track?.name) errors.push('Track missing id or name');
    if (trackIds.has(track.id)) errors.push('Duplicate track id: ' + track.id);
    trackIds.add(track.id);
  }
  const itemIds = new Set();
  for (const item of items) {
    if (!item?.id || !item?.title || !item?.track) errors.push('Opportunity missing id, title, or track');
    if (itemIds.has(item.id)) errors.push('Duplicate opportunity id: ' + item.id);
    itemIds.add(item.id);
    if (!trackIds.has(item.track)) errors.push('Unknown track "' + item.track + '" on ' + item.id);
    if (!item.url || !/^https:\/\//.test(item.url)) errors.push('Invalid HTTPS url on ' + item.id);
    if (item.deadline && !/^\d{4}-\d{2}-\d{2}$/.test(item.deadline)) errors.push('Invalid ISO deadline on ' + item.id);
    if (!Array.isArray(item.eligibility) || !item.eligibility.length) errors.push('Missing eligibility tags on ' + item.id);
    if (!item.reward || !item.playbook) errors.push('Missing reward or playbook on ' + item.id);
  }
  return errors;
}
