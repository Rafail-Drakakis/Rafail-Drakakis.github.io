export const site = {
  name: 'Rafail Drakakis',
  title: 'Rafail Drakakis — Junior SAP Developer @ PwC',
  description:
    'Junior SAP Developer at PwC Greece. CS graduate building production platforms, ML pipelines, and geospatial tools.',
  tagline: 'Junior SAP Developer @ PwC',
  location: 'Athens, Greece',
  email: 'rafaildrakakis123@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rafail-drakakis-07926b19b/',
  github: 'https://github.com/Rafail-Drakakis',
  url: 'https://rafail-drakakis.github.io',
  about:
    'Computer Science graduate from the University of Crete.',
  aboutWork: [
    {
      company: 'PwC Greece',
      summary: 'Junior SAP Developer.',
    },
    {
      company: 'YIOTIS S.A.',
      summary:
        'Built a machine-learning pipeline to forecast Euronext milling-wheat prices, and a competitive-intelligence platform with a searchable market-study database, a document chatbot, and supermarket price tracking.',
    },
    {
      company: 'FORTH-SPL',
      summary:
        'Built disaster-imagery datasets and a Flask app that classifies disaster photos and maps Sentinel-2 before-and-after change. Also automated satellite-image retrieval for analysts.',
    },
    {
      company: 'Algorithmics Greece',
      summary: 'Taught Python to students aged 12–16, with a focus on problem-solving and hands-on projects.',
    },
    {
      company: 'University of Crete',
      summary: 'Teaching assistant for CS108, CS109, CS208, and CS209. Managed course materials and gave feedback on student work.',
    },
  ],
  aboutProjects:
    'I also built PyLearn and PanEdu, multi-tenant teaching platforms still used by real schools.',
  openTo: 'Open to conversations about SAP delivery, full-stack platforms, and applied ML.',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
] as const;
