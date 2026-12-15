export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
  type: 'work' | 'volunteer';
}

export const experience: ExperienceItem[] = [
  {
    company: 'PwC Greece',
    role: 'Junior SAP Developer',
    location: 'Athens, Greece',
    period: 'December 2026 – Present',
    type: 'work',
    bullets: [],
  },
  {
    company: 'YIOTIS S.A.',
    role: 'Software Engineering Intern',
    location: 'Athens, Greece',
    period: 'August 2026 – October 2026',
    type: 'work',
    bullets: [
      'Built an end-to-end ML pipeline for Euronext milling-wheat settlement forecasting with point-in-time features, data-quality gates, and leakage-safe evaluation across Ridge, XGBoost, and sequence models.',
      'Delivered a competitive-intelligence platform: searchable market-study database (FastAPI + SQLite), document-grounded chatbot with hybrid retrieval and a local LLM, plus Playwright scrapers for supermarket prices with Excel export.',
    ],
  },
  {
    company: 'FORTH-SPL',
    role: 'Software Developer',
    location: 'Heraklion, Crete',
    period: 'April 2024 – September 2026',
    type: 'work',
    bullets: [
      'Built a disaster-imagery dataset pipeline (earthquake, flood, wildfire) from MEDIC/ECCV and web sources, with multithreaded downloads and image integrity checks for train/val splits.',
      'Shipped a Flask app with EfficientNet-B0 for photo-based disaster classification and map-driven Sentinel-2 before/after change detection (OpenCV + patch-level confidence thresholds).',
      'Automated Sentinel Hub retrieval with OAuth, tiled downloads, response caching (SQLite/PostgreSQL), and Docker Compose for repeatable analyst workflows.',
    ],
  },
  {
    company: 'Algorithmics Greece',
    role: 'Python Programming Instructor',
    location: 'Remote',
    period: 'November 2024 – June 2026',
    type: 'work',
    bullets: [
      'Taught Python to student groups (ages 12–16), focusing on algorithmic thinking and problem-solving.',
      'Supported hands-on programming projects while adapting content to diverse learning styles and paces.',
    ],
  },
  {
    company: 'University of Crete, Computer Science Department',
    role: 'Teaching Assistant',
    location: 'Heraklion, Greece',
    period: 'October 2023 – June 2024',
    type: 'work',
    bullets: [
      'Supported instruction for CS108, CS109, CS208, and CS209 (English I–IV).',
      'Managed course materials and platforms, and provided feedback on student assignments.',
    ],
  },
  {
    company: 'Career Fair, University of Crete',
    role: 'Main Organizer',
    location: 'Heraklion, Greece',
    period: 'December 2024',
    type: 'volunteer',
    bullets: [
      'Led the organization of the Computer Science Career Fair at Voutes Campus, coordinating a team of twenty students in collaboration with the UoC Career and Liaison Office.',
    ],
  },
];
