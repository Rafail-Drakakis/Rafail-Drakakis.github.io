export interface SkillGroup {
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: 'Enterprise & SAP',
    items: ['SAP', 'Enterprise delivery'],
  },
  {
    title: 'Backend & platforms',
    items: ['Python', 'FastAPI', 'Flask', 'PostgreSQL', 'SQLite', 'Redis', 'Docker', 'Stripe'],
  },
  {
    title: 'Frontend',
    items: ['TypeScript', 'JavaScript', 'React'],
  },
  {
    title: 'ML & geospatial',
    items: ['PyTorch', 'scikit-learn', 'XGBoost', 'pandas', 'OpenCV', 'Sentinel Hub'],
  },
  {
    title: 'Systems',
    items: ['C', 'C++', 'Java', 'Git', 'Linux', 'Playwright', 'LaTeX'],
  },
];

export const languages = [
  { level: 'Native', items: ['Greek', 'Armenian'] },
  { level: 'Professional working proficiency', items: ['English'] },
];

export const interests = ['Basketball', 'Chess', 'Hiking'];
