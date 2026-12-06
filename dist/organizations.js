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
