export interface Project {
  slug: string;
  title: string;
  description: string;
  github?: string;
  url?: string;
  caseStudy?: string;
  tags: string[];
  featured: boolean;
  gradient: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  outcome: string;
  stack: string[];
  url?: string;
  github?: string;
}

const GITHUB_BASE = 'https://github.com/Rafail-Drakakis';

export function projectImagePath(slug: string): string {
  return `${import.meta.env.BASE_URL}images/projects/${slug}.webp`;
}

export const projects: Project[] = [
  {
    slug: 'pylearn',
    title: 'PyLearn',
    description:
      'Multi-tenant Python learning SaaS for schools — curriculum authoring, sandboxed grading, classroom tooling, and Stripe billing.',
    url: 'https://pylearn.gr',
    caseStudy: '/projects/pylearn',
    tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'Stripe'],
    featured: true,
    gradient: 'from-amber-500 to-yellow-900',
  },
  {
    slug: 'panedu',
    title: 'PanEdu',
    description:
      'Multi-tenant tutoring-center platform — scheduling, attendance, grades, finance, and Stripe for multi-branch operations.',
    url: 'https://panedu.gr',
    caseStudy: '/projects/panedu',
    tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Cloudflare', 'Stripe'],
    featured: true,
    gradient: 'from-sky-600 to-cyan-900',
  },
  {
    slug: 'reviews-classifier',
    title: 'Reviews Classifier',
    description:
      'IMDb sentiment classification comparing classical ML and deep learning models with a LaTeX experiment report.',
    github: `${GITHUB_BASE}/Reviews-classifier`,
    tags: ['Python', 'scikit-learn', 'PyTorch', 'NLTK'],
    featured: true,
    gradient: 'from-lime-600 to-emerald-900',
  },
  {
    slug: 'alpha-compiler',
    title: 'Alpha Compiler',
    description:
      'Educational compiler in C with a complete lexer, parser, and code generation pipeline.',
    github: `${GITHUB_BASE}/Alpha-compiler`,
    tags: ['C', 'Flex', 'Bison'],
    featured: true,
    gradient: 'from-slate-500 to-slate-900',
  },
  {
    slug: 'linux-security-suite',
    title: 'Linux Security Suite',
    description:
      'Linux security toolkit with syscall tracing via ptrace, PCAP network analysis, and LD_PRELOAD activity logging.',
    github: `${GITHUB_BASE}/linux-security-suite`,
    tags: ['C', 'Linux', 'libpcap'],
    featured: false,
    gradient: 'from-red-600 to-orange-900',
  },
  {
    slug: 'microtcp',
    title: 'microTCP',
    description:
      'Reliable TCP-like protocol over UDP with handshake, flow control, congestion control, and retransmissions.',
    github: `${GITHUB_BASE}/microTCP`,
    tags: ['C', 'UDP', 'Networking'],
    featured: false,
    gradient: 'from-cyan-600 to-blue-900',
  },
  {
    slug: 'media-server',
    title: 'Media Server',
    description:
      'Self-hosted streaming service with library scanning, JWT auth, watch progress, and a React frontend.',
    github: `${GITHUB_BASE}/Media-server`,
    tags: ['Node.js', 'React', 'Express', 'SQLite'],
    featured: false,
    gradient: 'from-violet-600 to-indigo-900',
  },
  {
    slug: 'coins-collection',
    title: 'Coin Vault',
    description:
      'Full-stack coin collection app with dashboard analytics, filters, and a world choropleth map.',
    github: `${GITHUB_BASE}/Coins-collection`,
    tags: ['React', 'TypeScript', 'Express', 'SQLite'],
    featured: false,
    gradient: 'from-amber-500 to-yellow-800',
  },
  {
    slug: 'event-management-system',
    title: 'Event Management System',
    description:
      'Flask and SQLite booking app for events, tickets, reservations, and revenue stats.',
    github: `${GITHUB_BASE}/Event-management-system`,
    tags: ['Python', 'Flask', 'SQLite'],
    featured: false,
    gradient: 'from-green-600 to-teal-900',
  },
  {
    slug: 'linux-shell',
    title: 'Linux Shell',
    description:
      'Custom Unix shell with pipes, redirection, variables, control flow, and command history.',
    github: `${GITHUB_BASE}/linux-shell`,
    tags: ['C', 'Shell'],
    featured: false,
    gradient: 'from-gray-600 to-gray-900',
  },
  {
    slug: 'media-downloader',
    title: 'Media Downloader',
    description:
      'PyQt5 GUI for batch multimedia downloads using yt_dlp with progress tracking and format selection.',
    github: `${GITHUB_BASE}/Media-downloader`,
    tags: ['Python', 'PyQt5'],
    featured: false,
    gradient: 'from-fuchsia-600 to-purple-900',
  },
  {
    slug: 'midus-ordinal-analysis',
    title: 'MIDUS Ordinal Analysis',
    description:
      'Exploratory analysis and ordinal probit modeling of MIDUS loneliness and depression survey data.',
    github: `${GITHUB_BASE}/MIDUS-Ordinal-Analysis`,
    tags: ['Python', 'pandas', 'statsmodels'],
    featured: false,
    gradient: 'from-indigo-600 to-violet-900',
  },
  {
    slug: 'grainsignal',
    title: 'GrainSignal',
    description:
      'Local research UI for Euronext milling-wheat outlooks, with walk-forward checks and a FastAPI forecast service.',
    github: `${GITHUB_BASE}/Internship-projects`,
    tags: ['Python', 'FastAPI', 'React', 'XGBoost'],
    featured: false,
    gradient: 'from-yellow-600 to-amber-900',
  },
  {
    slug: 'jotis-competition',
    title: 'Jotis Competition Tools',
    description:
      'Competition-study database, supermarket price scrape, and a document-grounded local chatbot for Greek product sheets.',
    github: `${GITHUB_BASE}/Internship-projects`,
    tags: ['Python', 'FastAPI', 'SQLite', 'Playwright'],
    featured: false,
    gradient: 'from-rose-600 to-red-900',
  },
  {
    slug: 'natural-disaster-classifier',
    title: 'Natural Disaster Classifier',
    description:
      'EfficientNet photo classifier with a Flask map UI and Sentinel-2 before/after change detection.',
    github: `${GITHUB_BASE}/Natural-disaster-classifier`,
    tags: ['Python', 'PyTorch', 'Flask', 'OpenCV'],
    featured: false,
    gradient: 'from-orange-600 to-stone-900',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: 'pylearn',
    title: 'PyLearn',
    summary:
      'A multi-tenant SaaS that lets coding schools run Python curricula, classrooms, sandboxed grading, and billing in one product.',
    problem:
      'Coding schools needed more than a static LMS: per-school isolation, live coding for students, safe server-side grading, and teacher tooling — without stitching disconnected tools together.',
    approach: [
      'Designed per-school PostgreSQL schema isolation with role-based portals for students, teachers, and admins.',
      'Built a Monaco-based student workspace with in-browser previews and Redis-queued Docker sandbox grading.',
      'Shipped curriculum authoring, classroom management, submission review, analytics, and Stripe trials/subscriptions.',
    ],
    outcome:
      'Production platform at pylearn.gr used by real schools for teaching Python with secure execution and billing built in.',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Stripe'],
    url: 'https://pylearn.gr',
  },
  {
    slug: 'panedu',
    title: 'PanEdu',
    summary:
      'Operations platform for tutoring centers covering branches, scheduling, attendance, grades, materials, and finance.',
    problem:
      'Tutoring centers juggle multi-branch operations, staff roles, student progress, and payments across spreadsheets. They needed one system with clear roles and reliable billing.',
    approach: [
      'Implemented multi-tenant organization isolation and portals for admins, secretaries, teachers, and students.',
      'Covered scheduling, attendance, grades, materials, tuition installments, PDF receipts, and Excel/PDF reports.',
      'Evolved the API with Redis-backed jobs and a serverless TypeScript/Hono path on Cloudflare Workers and D1.',
    ],
    outcome:
      'Live product at panedu.gr supporting day-to-day tutoring-center operations and Stripe subscriptions.',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Cloudflare Workers', 'D1', 'Stripe'],
    url: 'https://panedu.gr',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);
