import { MAIN_SITE, PROJECTS_URL } from './site';

export const FLAGSHIP = {
  id: 'formmatic',
  title: 'Formmatic',
  category: 'Browser automation',
  art: 'autoApply',
  tone: 'amber',
  pitch: 'Formmatic fills browser forms from local records and verified answers. The agent handles the questions that remain.',
  principle: 'A form only passes if every field matches, including the ones that should stay blank.',
  stats: [
    { value: '17/18', label: 'Qwen 4 alone' },
    { value: '18/18', label: 'With Formmatic' },
    { value: '53.01s', label: 'Time alone' },
    { value: '45.78s', label: 'Time with tool' },
  ],
  links: [{ label: 'See benchmark', href: 'https://github.com/reuben-roy/formmatic#browser-benchmark' }],
  note: '18 synthetic forms · One run per setup',
};

export const EXHIBITS = [
  {
    id: 'agent-ready',
    title: 'Agent Ready',
    category: 'Developer tools',
    art: 'server',
    tone: 'mint',
    pitch: 'Set up repeatable checks for a repository and prove they can catch a mistake.',
    proof: ['Test behavior that users rely on', 'Introduce a deliberate regression and verify the failure'],
    links: [{ label: 'Explore checks', href: 'https://agent-ready.explosion.fun/' }],
  },
  {
    id: 'job-applicator',
    title: 'Job Applicator',
    category: 'macOS',
    art: 'mailbox',
    tone: 'blue',
    pitch: 'A Mac app that fills job applications on Greenhouse and Ashby.',
    proof: ['Measured model calls per application', 'Investigated stalled batches and on-device response time'],
    links: [{ label: 'Read the performance study', href: `${MAIN_SITE}/blog/post/making-job-applicator-faster/` }],
  },
  {
    id: 'greatness',
    title: 'Greatness',
    category: 'Data product',
    art: 'greatness',
    tone: 'orange',
    pitch:
      'Define what greatness means to you, upload your browsing history, and get a composite score for intentional attention.',
    proof: [
      'Parsed in the browser, so raw history never reaches the server',
      'Self-Actualization 45% · Deep Work 30% · Drift Friction 25%',
      'Opt-in public leaderboard',
    ],
    links: [{ label: 'Open project', href: `${PROJECTS_URL}greatness/` }],
  },
  {
    id: 'side-track',
    title: 'Side-Track',
    category: 'iOS app · Shipped',
    art: 'sideTrack',
    tone: 'mint',
    pitch:
      'A local-first lifting tracker on the App Store, with a per-muscle fatigue engine that picks your next workout.',
    proof: [
      'Fatigue model with per-muscle recovery rates',
      '1RM estimated four ways, updated every qualifying set',
      'HealthKit sync and a global leaderboard',
    ],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/side-track/id6755348971' },
      { label: 'Details', href: `${MAIN_SITE}/side-track/` },
    ],
  },
  {
    id: 'youtube-scholar',
    title: 'YouTube Scholar',
    category: 'Data visualisation',
    art: 'youtubeScholar',
    tone: 'rose',
    pitch:
      'An interactive D3 audit of years of watch history: curiosity velocity, channel loyalty, and the shape of a rabbit hole.',
    proof: [
      'Takeout pipeline from raw HTML and CSV exports',
      'Curiosity velocity, loyalty, and topic drift views',
    ],
    links: [{ label: 'Open project', href: `${PROJECTS_URL}youtube-scholar/` }],
  },
  {
    id: 'lofty',
    title: 'Lofty',
    category: 'AI product',
    art: 'lofty',
    tone: 'blue',
    pitch:
      'A real-estate CRM demo with a hybrid onboarding assistant: deterministic guides first, retrieval second, the LLM last.',
    proof: [
      'Guides above 0.75 confidence skip the LLM entirely',
      'Embeddings blended with lexical search over FAQ and tutorials',
      'Nine guided tours driven by DOM overlays',
    ],
    links: [{ label: 'View repository', href: 'https://github.com/reuben-roy/blistering-barnacles' }],
  },
  {
    id: 'auto-apply',
    title: 'Auto-Apply',
    category: 'Case study',
    art: 'autoApply',
    tone: 'amber',
    pitch: 'An earlier job application agent that uses confidence scores to decide when a person should review a form.',
    proof: ['Reads application schemas', 'Separates answer generation from submission decisions'],
    links: [{ label: 'Read the case study', href: `${PROJECTS_URL}auto-apply/` }],
  },
];
