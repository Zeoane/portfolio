export interface Skill {
  name: string;
  icon: string;
}

/** Skills in Figma order. */
export const SKILLS: Skill[] = [
  { name: 'Angular', icon: 'angular' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'HTML', icon: 'html' },
  { name: 'CSS', icon: 'css' },
  { name: 'REST-API', icon: 'rest-api' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Git', icon: 'git' },
  { name: 'Material Design', icon: 'material-design' },
  { name: 'Scrum', icon: 'scrum' },
];

/** Technologies currently being learned. */
export const LEARNING: Skill[] = [
  { name: 'Python', icon: 'python' },
  { name: 'Django', icon: 'django' },
  { name: 'DRF', icon: 'drf' },
  { name: 'Linux', icon: 'linux' },
];

/** Display names for project icons not listed in SKILLS. */
export const TECH_NAMES: Record<string, string> = {
  python: 'Python',
  django: 'Django',
  drf: 'Django REST Framework',
  n8n: 'n8n',
  ai: 'AI / LLM Integration',
};
