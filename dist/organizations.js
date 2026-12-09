const link = (label,url) => ({label,url});
const github = username => link('@' + username,'https://github.com/' + username);

export const aossie = {
  id:'aossie',
  name:'AOSSIE',
  program:'Google Summer of Code',
  logo:'./assets/aossie.svg',
  fullName:'Australian Open Source Software Innovation and Education',
  project:'Ell-ena',
  year:2026,
  contributor:'Dhruvi Srivastava',
  contributorProfile:'https://in.linkedin.com/in/dhruvvisri',
  summary:'Mobile Prototype to Production Ready AI Assistant',
  topics:['Self-hosted Faster-Whisper transcription','RAG across meetings, tasks and tickets','GitHub issue sync and webhooks','Flutter Web and production deployment'],
  contactPolicy:'Use AOSSIE’s official Discord for GSoC questions. AOSSIE prohibits private DMs and unofficial channels between prospective applicants and mentors. Ask where Ell-ena discussions happen and post your question publicly.',
  community:[
    link('AOSSIE Main Discord','https://discord.gg/xnmAPS7zqB'),
    link('Stability Nexus Discord','https://discord.gg/fuuWX4AbJt'),
    link('Communication rules','https://github.com/AOSSIE-Org/Info/blob/main/Rules/Communication.md')
  ],
  resources:[
    link('Ell-ena repository','https://github.com/AOSSIE-Org/Ell-ena'),
    link('AOSSIE on GitHub','https://github.com/AOSSIE-Org'),
    link('Contributor guidelines','https://github.com/AOSSIE-Org/Info'),
    link('GSoC 2026 organization listing','https://summerofcode.withgoogle.com/programs/2026/organizations/aossie'),
    link('AOSSIE programs','https://aossie.org/en/programs')
  ],
  repositories:['https://github.com/AOSSIE-Org','https://github.com/AOSSIE-Org/Ell-ena'],
  mentors:[
    {
      id:'bruno',name:'Dr. Bruno Woltzenlogel Paleo',role:'AOSSIE founder and organization administrator',
      discord:'@b.wp',github:[github('ceilican'),github('Zahnentferner')],
      background:'Formal methods, computational logic, automated reasoning, blockchain, and open-source leadership.',
      profiles:[link('LinkedIn','https://www.linkedin.com/in/brunowp/'),link('Personal website','https://paleo.woltzenlogel.org/'),link('GitLab','https://gitlab.com/bruno-wp'),link('Google Scholar','https://scholar.google.com/citations?user=m8dFEawAAAAJ'),link('ResearchGate','https://www.researchgate.net/profile/Bruno-Woltzenlogel-Paleo'),link('Academia.edu','https://independent.academia.edu/BrunoWoltzenlogelPaleo'),link('ORCID','https://orcid.org/0000-0002-4087-3856')],
      evidence:[link('AOSSIE account and Discord mapping','https://aossie-website.vercel.app/ideas/2026/Bot')],
      note:'His website links to ceilican. AOSSIE lists Zahnentferner. These are kept as separate profile links.'
    },
    {
      id:'yatika',name:'Yatika Kain',role:'GSoC 2025 EduAid contributor and GSoC 2026 Ell-ena mentor',
      discord:'Unverified',github:[github('yatikakain')],
      background:'Adaptive AI quizzes, cross-platform desktop apps, PDF optimization with Web Workers, YouTube quizzes, and browser extensions.',
      profiles:[link('LinkedIn','https://www.linkedin.com/in/yatika-kain-4475492a0/'),link('EduAid GSoC 2025 final report','https://github.com/yatikakain/GSoC-2025')],
      evidence:[link('EduAid final report','https://github.com/yatikakain/GSoC-2025')]
    },
    {
      id:'madhav',name:'Madhav Gupta',role:'AOSSIE contributor, GSoC 2025 alumnus, and GSoC 2026 Ell-ena mentor',
      discord:'@m4dhav',github:[github('M4dhav')],
      background:'Flutter, Dart, mobile and full-stack engineering, AI and RAG, and backend infrastructure.',
      profiles:[link('LinkedIn','https://www.linkedin.com/in/m4dhav/'),link('X','https://x.com/M4dhav1'),link('Portfolio','https://www.m4dhav.tech/')],
      evidence:[link('AOSSIE account and Discord mapping','https://aossie-website.vercel.app/ideas/2026/DevOps')]
    },
    {
      id:'garv',name:'Garv Agarwal (SharkyBytes)',role:'GSoC 2025 Ell-ena contributor and GSoC 2026 Ell-ena mentor',
      discord:'@sharkybytes_',github:[github('SharkyBytes')],
      background:'Built an earlier version of Ell-ena, an AI-powered task manager, during GSoC 2025.',
      profiles:[link('LinkedIn','https://www.linkedin.com/in/garv--agarwal/'),link('Ell-ena GSoC 2025 final report','https://gist.github.com/SharkyBytes/47719252ecfc2ab5dfbef6a7ae39335e')],
      evidence:[link('AOSSIE account and Discord mapping','https://aossie-website.vercel.app/ideas/2026/Bot')]
    }
  ],
  geography:{label:'Australia',description:'AOSSIE is an Australian open-source organization.'},
  draft:'Hi everyone! I’ve been reading about Dhruvi Srivastava’s GSoC 2026 work on Ell-ena. I’m interested in the architecture around transcription and GitHub issue sync. Could you point me to the current architecture docs or a good first issue for a new contributor? Thanks!'
};

export const featuredOrganizations = [aossie];

const orgEntry = (program,name,repositories,extra = {}) => ({
  id:name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),
  program,
  name,
  repositories:Array.isArray(repositories) ? repositories : [repositories],
  ...extra
});

const gsocOrganizations = [
  ['AboutCode','https://github.com/aboutcode-org'],
  ['InVesalius','https://github.com/invesalius/invesalius3'],
  ['NumFOCUS','https://github.com/numfocus'],
  ['Sugar Labs','https://github.com/sugarlabs'],
  ['OWASP','https://github.com/OWASP'],
  ['Mifos Initiative','https://github.com/openMF'],
  ['OpenAstronomy (Stingray)',['https://github.com/OpenAstronomy','https://github.com/StingraySoftware/stingray']],
  ['Ruby','https://github.com/ruby'],
  ['NRNB (National Resource for Network Biology)','https://github.com/nrnb'],
  ['Kiwix','https://github.com/kiwix'],
  ['GA4GH','https://github.com/ga4gh'],
  ['cBioPortal','https://github.com/cBioPortal'],
  ['INCF','https://github.com/INCF'],
  ['JdeRobot','https://github.com/JdeRobot'],
  ['JSON Schema','https://github.com/json-schema-org'],
  ['OpenVINO Toolkit','https://github.com/openvinotoolkit'],
  ['KDE Community',['https://invent.kde.org','https://github.com/KDE']],
  ['PEcAn Project','https://github.com/PecanProject'],
  ['Zulip','https://github.com/zulip'],
  ['DAGG / Dagger',['https://github.com/dagg','https://github.com/dagger']],
  ['OSGeo','https://github.com/OSGeo'],
  ['Open Transit Software Foundation',['https://github.com/OneBusAway','https://opentransitsoftwarefoundation.org']],
  ['CCExtractor','https://github.com/CCExtractor'],
  ['MoFA','https://github.com/mofa-org/mofa'],
  ['CircuitVerse','https://github.com/CircuitVerse'],
  ['CNCF - kpt','https://github.com/kptdev'],
  ['Ceph','https://github.com/ceph'],
  ['Processing Foundation','https://github.com/processing'],
  ['Rocket.Chat','https://github.com/RocketChat'],
  ['ns-3',['https://gitlab.com/nsnam/ns-3-dev','https://github.com/nsnam/ns-3-dev-git']],
  ['UC OSPO','https://github.com/UC-OSPO-Network'],
  ['Git','https://github.com/git/git'],
  ['OneBusAway','https://github.com/OneBusAway'],
  ['Manifold','https://github.com/elalish/manifold'],
  ['Open Technologies Alliance - GFOSS','https://github.com/eellak'],
  ['CERN-HSF','https://github.com/HSF'],
  ['Apache Software Foundation','https://github.com/apache'],
  ['KubeVirt','https://github.com/kubevirt'],
  ['ML4SCI','https://github.com/ML4SCI'],
  ['Wikimedia Foundation','https://github.com/wikimedia'],
  ['Intel','https://github.com/intel'],
  ['OpenMS','https://github.com/OpenMS/OpenMS'],
  ['Tiled','https://github.com/mapeditor/tiled'],
  ['Alaska','https://github.com/uaanchorage/GSoC'],
  ['FLARE (Mandiant)','https://github.com/mandiant/flare-gsoc'],
  ['Submitty',['https://github.com/Submitty','https://github.com/Submitty/Submitty'],'GSoC 2024'],
  ['CRIU','https://github.com/checkpoint-restore/criu'],
  ['Stellar Group - HPX',['https://github.com/STEllAR-GROUP','https://github.com/TheHPXProject/hpx'],'GSoC 2026']
].map(([name,repositories,profileLabel = 'GSoC',notes]) => orgEntry('Google Summer of Code',name,repositories,{
  profileLabel,
  ...(notes ? {notes} : {})
}));

const lfxOrganizations = [
  ['etcd (CNCF)','https://github.com/etcd-io/etcd'],
  ['SONiC','https://github.com/sonic-net'],
  ['CNCF (Headlamp)','https://github.com/headlamp-k8s/headlamp'],
  ['Meshery','https://github.com/meshery/meshery'],
  ['CNCF Harbor','https://github.com/goharbor/harbor'],
  ['Kmesh','https://github.com/kmesh-net/kmesh'],
  ['CNCF - KubeStellar','https://github.com/kubestellar/kubestellar'],
  ['Apicurio','https://github.com/Apicurio'],
  ['Volcano','https://github.com/volcano-sh/volcano'],
  ['Jaeger Tracing','https://github.com/jaegertracing'],
  ['Caracal','https://github.com/Garudex-Labs/caracal'],
  ['PipeCD','https://github.com/pipe-cd/pipecd'],
  ['WasmEdge','https://github.com/WasmEdge/WasmEdge'],
  ['Fabric-X EVM','https://github.com/hyperledger/fabric-x-evm'],
  ['Open Mainframe Project','https://github.com/openmainframeproject'],
  ['Kyverno','https://github.com/kyverno/kyverno'],
  ['Lima','https://github.com/lima-vm/lima'],
  ['CNCF - Microcks','https://github.com/microcks/microcks'],
  ['Hyphae (LF Energy)','https://github.com/hyphae'],
  ['OpenSSF','https://github.com/ossf'],
  ['CNCF - Cartography','https://github.com/cartography-cncf/cartography'],
  ['KubeEdge','https://github.com/kubeedge/kubeedge'],
  ['Kubescape','https://github.com/kubescape/kubescape'],
  ['Podman / Container Tools',['https://github.com/containers/podman','https://github.com/containers']],
  ['Web3j','https://github.com/LFDT-web3j/web3j'],
  ['KEcoLab','https://github.com/KDE/kecolab'],
  ['OpenCost','https://github.com/opencost/opencost'],
  ['Kubero','https://github.com/kubero-dev/kubero'],
  ['Hyperledger (LF Decentralized Trust)','https://github.com/hyperledger'],
  ['Magma','https://github.com/magma/magma']
].map(([name,repositories]) => orgEntry('LFX Mentorship',name,repositories,{profileLabel:'LFX Mentorship'}));

const sobOrganizations = [
  ['SeedSigner','https://github.com/SeedSigner/seedsigner','seedsigner'],
  ['Stable Channels','https://github.com/toneloc/stable-channels','stable-channels'],
  ['Coinswap','https://github.com/citadel-tech/coinswap','coinswap'],
  ['Shopstr','https://github.com/shopstr-eng/shopstr','shopstr'],
  ['Braidpool','https://github.com/braidpool/braidpool','braidpool'],
  ['VLS (Validating Lightning Signer)','https://gitlab.com/lightning-signer/validating-lightning-signer','vls'],
  ['JAM (JoinMarket)','https://github.com/joinmarket-webui/jam','jam'],
  ['Kern','https://www.summerofbitcoin.org/organizations','kern','ESP32-P4 air-gapped signing project'],
  ['hoytech/strfry','https://github.com/hoytech/strfry','strfry'],
  ['Bitcoin Fuzz','https://github.com/bitcoinfuzz/bitcoinfuzz','bitcoin-fuzz'],
  ['Bitcoin Design Community','https://github.com/BitcoinDesign','bitcoin-design'],
  ['Unchained',['https://github.com/caravan-bitcoin/caravan','https://github.com/unchained-capital/caravan'],'caravan','SoB 2025 · Caravan','Tracker history (SoB 2025)']
].map(([name,repositories,sobId,notes,profileLabel = 'Tracker history']) => orgEntry('Summer of Bitcoin',name,repositories,{
  profileLabel,
  profileRoute:'#open-source/program-1/history/' + sobId,
  ...(notes ? {notes} : {})
}));

const mlhOrganizations = [
  ['MLH Fellowship (@MLH-Fellowship)','https://github.com/MLH-Fellowship','Official MLH Fellowship pods, orientation templates & cohort projects · Spring 2027 deadline Jan 4, 2027'],
  ['GitHub (Externship & Docs)','https://github.com/github','GitHub Externship Track & open-source documentation/tooling'],
  ['Meta Open Source','https://github.com/facebook','Meta-sponsored Open Source Track cohorts'],
  ['Solana Labs','https://github.com/solana-labs','Web3 Engineering pods & Solana orientation projects'],
  ['FastAPI','https://github.com/fastapi/fastapi','Open Source Track Python backend ecosystem'],
  ['Next.js (Vercel)','https://github.com/vercel/next.js','Open Source Track full-stack React framework ecosystem']
].map(([name,repositories,notes]) => orgEntry('MLH Fellowship',name,repositories,{
  profileLabel:'MLH Fellowship',
  notes
}));

const outreachyOrganizations = [
  ['Outreachy Platform (outreachy/website)','https://github.com/outreachy/website','Outreachy portal codebase (Python/Django) · $7,000 USD stipend (30 hrs/wk)'],
  ['The Rust Project','https://github.com/rust-lang','Participating Outreachy community (rustc, Cargo & core tools)'],
  ['Servo','https://github.com/servo/servo','Rust web browser engine (Linux Foundation Europe)'],
  ['CNCF OpenTelemetry','https://github.com/open-telemetry','Cloud-native observability SDKs & tooling'],
  ['GNOME','https://github.com/GNOME','Desktop environment & GTK ecosystem'],
  ['OCaml','https://github.com/ocaml','Functional systems language & compiler tooling'],
  ['Git','https://github.com/git/git','Version control core (participating Outreachy community)'],
  ['Wikimedia Foundation','https://github.com/wikimedia','Open knowledge platforms & MediaWiki'],
  ['Apache Software Foundation','https://github.com/apache','Multi-project FOSS umbrella'],
  ['Wagtail','https://github.com/wagtail/wagtail','Python/Django CMS (historical Outreachy participant)'],
  ['Outreachy Communities Directory','https://www.outreachy.org/communities/','Browse Bioconductor, Debian, Linux Kernel, OpenStack & May 2027 communities (sign-ups Jan–Feb)']
].map(([name,repositories,notes]) => orgEntry('Outreachy',name,repositories,{
  profileLabel:'Outreachy',
  notes
}));

export const programOrganizations = [...gsocOrganizations,...lfxOrganizations,...sobOrganizations,...mlhOrganizations,...outreachyOrganizations];
