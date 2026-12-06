const source = (label,url) => ({label,url});
const repo = 'https://github.com/AOSSIE-Org/Ell-ena';
const gsoc = year => 'https://summerofcode.withgoogle.com/programs/' + year + '/organizations/aossie';
const ideas = year => 'https://github.com/AOSSIE-Org/Info/blob/main/Programs/GoogleSummerOfCode/' + year + '/Ideas.md';
const garvReport = 'https://gist.github.com/SharkyBytes/47719252ecfc2ab5dfbef6a7ae39335e';
const yatikaReport = 'https://github.com/yatikakain/GSoC-2025';
const evidence = (repoUrl,number,type='pull') => source((type==='pull'?'PR ':'Issue ') + '#' + number,repoUrl + '/' + type + '/' + number);
const mentor = (name,github,role) => ({name,github,role});

export const aossieResearch = {
  checked:'7 December 2026',
  policy:'The draft 2027 ideas list leaves selection criteria and application procedures to each project idea. AOSSIE explicitly asks applicants to avoid unsolicited AI-generated issues and PRs. Read the current idea, use the official public channel, and agree on scope before submitting work.',
  organization:[
    ['Status','Returning organization. Official archives link the 2024, 2025 and 2026 rounds.'],
    ['Archived project counts','2024: 18 · 2025: 19 · 2026: 22 accepted projects in the linked project index. Counts are index totals.'],
    ['Project ideas','Compare the official idea lists with accepted-project archives. Proposed ideas can change or go unfilled.'],
    ['Application and proposal','Follow Google’s contributor timeline and the procedure in the specific AOSSIE idea. The 2027 list is a draft.'],
    ['First interaction','Read contribution guidance and use AOSSIE’s public Discord to discuss the idea or ask a focused technical question.']
  ],
  sources:[
    source('AOSSIE website','https://aossie.org/'),source('GitHub organization','https://github.com/AOSSIE-Org'),
    source('2024 archive',gsoc(2024)),source('2025 archive',gsoc(2025)),source('2026 archive',gsoc(2026)),
    source('Year-by-year project index','https://www.gsocorganizationsguide.com/organizations/aossie/projects'),
    source('2026 ideas',ideas(2026)),source('2027 draft ideas and policy',ideas(2027)),
    source('Google contributor timeline','https://developers.google.com/open-source/gsoc/timeline'),
    source('AOSSIE contribution guidelines','https://github.com/AOSSIE-Org/Info'),
    source('Public Discord','https://discord.gg/xnmAPS7zqB')
  ],
  project:[
    ['Core stack','Flutter/Dart, Supabase/PostgreSQL, Edge Functions, and AI retrieval and summarization.'],
    ['Start in the code','Flutter screens and services in lib/, backend functions in supabase/functions/, and schema changes in supabase/migrations/.'],
    ['Frontend setup','Read FRONTEND.md and run the Flutter analyzer before deciding what to change.'],
    ['Backend setup','Read BACKEND.md. Follow the repo’s local development instructions for Supabase.'],
    ['Historical scope','2025 built the task assistant foundation. 2026 targeted web, transcription, retrieval and GitHub sync. The 2027 Ell-ena scope is unconfirmed.']
  ],
  projectSources:[
    source('Ell-ena repository and architecture',repo),source('Flutter setup',repo+'/blob/main/FRONTEND.md'),
    source('Backend setup',repo+'/blob/main/BACKEND.md'),source('2026 Ell-ena idea','https://aossie-website.vercel.app/ideas/2026/Ellena'),
    source('2026 accepted project','https://summerofcode.withgoogle.com/programs/2026/projects/2l5PcOuy'),
    source('Live open issues',repo+'/issues?q=is%3Aissue+is%3Aopen')
  ],
  history:[
    {year:2025,project:'Ell-ena · AI-powered task manager',contributor:'Garv Agarwal',mentor:'Jaideep Prasad',evidence:garvReport},
    {year:2025,project:'Ell-ena · AI-powered task manager',contributor:'Garv Agarwal',mentor:'Bhavik Mangla',evidence:garvReport},
    {year:2025,project:'Ell-ena · AI-powered task manager',contributor:'Garv Agarwal',mentor:'Pranavi Tadivalasa',evidence:garvReport},
    {year:2025,project:'Ell-ena · AI-powered task manager',contributor:'Garv Agarwal',mentor:'Bruno Woltzenlogel Paleo',evidence:garvReport},
    ...['Bruno Woltzenlogel Paleo','Yatika Kain','Madhav Gupta','Garv Agarwal'].map(mentor=>({year:2026,project:'Ell-ena · Production-ready AI assistant',contributor:'Dhruvi Srivastava',mentor,evidence:gsoc(2026)})),
    {year:2027,project:'Ell-ena · participation unconfirmed',contributor:'Unconfirmed',mentor:'Unconfirmed',evidence:ideas(2027)}
  ],
  contributors:[
    {
      name:'Dhruvi Srivastava',github:'dhruvi-16-me',year:2026,project:'Ell-ena',cutoff:'30 Apr 2026',
      firstIssue:{date:'29 Nov 2025',...evidence(repo,48,'issues')},
      firstPR:{date:'4 Dec 2025',...evidence(repo,49)},firstMerge:{date:'17 Dec 2025',...evidence(repo,49)},
      opened:18,merged:10,
      review:'SharkyBytes asked for evidence that a dependency broke setup. Dhruvi pointed to the reproducible failure and screenshot already filed in the linked issue. The PR later merged.',
      reviewSource:evidence(repo,49),proposal:'https://summerofcode.withgoogle.com/programs/2026/projects/2l5PcOuy',
      result:'Merged examples include Riverpod utilities, Edge Function CORS support, localization and the web dashboard shell.',
      delivery:[evidence(repo,271),evidence(repo,279),evidence(repo,277),evidence(repo,280)],
      remaining:'In the checked PRs, unified RAG retrieval, GitHub issue sync and linked-task webhooks remained open. Faster-Whisper worker foundation was closed without merge. Check for alternate implementations before treating any of these as unfinished project-wide.',
      remainingSources:[evidence(repo,312),evidence(repo,331),evidence(repo,333),evidence(repo,288)]
    },{
      name:'Garv Agarwal',github:'SharkyBytes',year:2025,project:'Ell-ena',cutoff:'8 May 2025',
      firstIssue:{date:'7 Mar 2025',...evidence('https://github.com/AOSSIE-Org/Perspective',61,'issues')},
      firstPR:{date:'7 Mar 2025',...evidence('https://github.com/AOSSIE-Org/Perspective',60)},
      firstMerge:{date:'9 Mar 2025',...evidence('https://github.com/AOSSIE-Org/PictoPy',379)},
      opened:20,merged:13,
      review:'ParagGhatage approved the PictoPy project-structure documentation PR. This provides evidence of a reviewed documentation contribution before selection, in a different AOSSIE repository.',
      reviewSource:evidence('https://github.com/AOSSIE-Org/PictoPy',379),proposal:'',
      result:'The final report describes the original task assistant, including authentication, team features, meeting transcription and contextual search.',
      delivery:[source('2025 final report',garvReport),evidence(repo,9),evidence(repo,23)]
    },{
      name:'Yatika Kain',github:'yatikakain',year:2025,project:'EduAid',cutoff:'8 May 2025',
      firstIssue:{date:'17 Oct 2024',...evidence('https://github.com/AOSSIE-Org/EduAid',54,'issues')},
      firstPR:{date:'20 Oct 2024',...evidence('https://github.com/AOSSIE-Org/EduAid',55)},
      firstMerge:{date:'20 Oct 2024',...evidence('https://github.com/AOSSIE-Org/EduAid',55)},
      opened:6,merged:6,
      review:'On the PDF modes PR, Yatika noted that the work covered the website and browser extension. Aditya062003 responded positively. The PR later merged.',
      reviewSource:evidence('https://github.com/AOSSIE-Org/EduAid',129),proposal:'',
      result:'The final report documents adaptive quiz difficulty, Web Worker PDF generation and quizzes from YouTube transcripts.',
      delivery:[source('EduAid final report',yatikaReport),evidence('https://github.com/AOSSIE-Org/EduAid',223)]
    }
  ],
  maintainers:[
    mentor('Bruno Woltzenlogel Paleo','Zahnentferner','Organization administrator. Ell-ena mentor in 2025 and 2026.'),
    mentor('Yatika Kain','yatikakain','EduAid contributor in 2025. Ell-ena mentor in 2026.'),
    mentor('Madhav Gupta','M4dhav','Ell-ena mentor in 2026.'),
    mentor('Garv Agarwal','SharkyBytes','Ell-ena contributor in 2025 and mentor in 2026. Asked for reproducible setup evidence on PR #49.'),
    mentor('Bhavik Mangla','bhavik-mangla','Ell-ena mentor in the 2025 report. Merged delivery PR #23.')
  ],
  actions:[
    ['Ell-ena','Flutter setup and validation','Run the local quickstart and analyzer. Capture a minimal reproduction if setup differs from the docs.','Pending'],
    ['Ell-ena','Flutter UI','Inspect open #175 and #300 for duplicate work or ownership. Ask publicly before starting either.','Pending'],
    ['Ell-ena','RAG and integrations','Read open #312, #331 and #333 to understand existing implementation efforts before proposing adjacent work.','Pending'],
    ['AOSSIE','2027 application scope','Check the current idea and ask whether Ell-ena has a confirmed 2027 scope or contribution route.','Pending']
  ],
  opportunities:[evidence(repo,175,'issues'),evidence(repo,300,'issues'),evidence(repo,225,'issues')],
  checklist:[
    'Import and deduplicate the 96 GSoC profiles','Import and deduplicate the 91 shortlisted connections',
    'Count unique organizations and repeated appearances','Rank the top 15 organizations for investigation',
    'Compare official 2024–2026 project archives','Map project-to-mentor assignments by year',
    'Select three contributors with public evidence per priority organization','Reconstruct pre-selection activity and review timelines',
    'Extract review standards and requested changes','Find realistic open issues or documentation gaps',
    'Compare opportunities against your skills and code','Set one weekly contribution target'
  ]
};

export const cohortTiers = [
  ['Deep research',15,'Timeline, PRs, reviews, proposal alignment and delivery'],
  ['Standard research',30,'Organization, project, first contributions and mentor history'],
  ['Basic index',51,'Identity, year, organization, project and GitHub']
];
