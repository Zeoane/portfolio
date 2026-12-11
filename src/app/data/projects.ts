export interface Project {
  /** Translation key in public/i18n (projects.<key>). */
  key: string;
  name: string;
  /** Icon names from public/icons/skills. */
  technologies: string[];
  /** Screenshot path in public/img. */
  screenshot: string;
  /** Live demo URL, empty hides the button. */
  liveUrl: string;
  /** Repository URL, empty hides the button. */
  githubUrl: string;
  /** Whether the project is listed. */
  show: boolean;
  /** Marks the project as work in progress. */
  ongoing?: boolean;
}

/** All projects in tab order. */
export const ALL_PROJECTS: Project[] = [
  {
    key: 'dabubble',
    name: 'DABubble',
    technologies: ['angular', 'typescript', 'html', 'css'],
    screenshot: 'img/project-dabubble.webp',
    liveUrl: 'https://dabubble.gabriele-lerch.dev',
    githubUrl: 'https://github.com/Zeoane/DABubble',
    show: true,
  },
  {
    key: 'join',
    name: 'Join',
    technologies: ['javascript', 'html', 'css', 'rest-api', 'n8n', 'ai'],
    screenshot: 'img/project-join.webp',
    liveUrl: 'https://join.gabriele-lerch.dev',
    githubUrl: 'https://github.com/Zeoane/Join-Issue-Collector',
    show: true,
  },
  {
    key: 'cuisine',
    name: 'Code à Cuisine',
    technologies: ['angular', 'typescript', 'rest-api', 'n8n', 'ai'],
    screenshot: 'img/project-cuisine.webp',
    liveUrl: 'https://cuisine.gabriele-lerch.dev',
    githubUrl: 'https://github.com/Zeoane/Code-Cuisine',
    show: true,
  },
  {
    key: 'pollo',
    name: 'El Pollo Loco',
    technologies: ['javascript', 'html', 'css'],
    screenshot: 'img/project-pollo-loco.webp',
    liveUrl: 'https://pollo-loco.gabriele-lerch.dev',
    githubUrl: 'https://github.com/Zeoane/el-pollo-loco',
    show: true,
  },
  {
    key: 'kanmind',
    name: 'KanMind',
    technologies: ['python', 'django', 'drf', 'rest-api'],
    screenshot: 'img/project-kanmind.webp',
    liveUrl: '',
    githubUrl: '',
    show: false,
    ongoing: true,
  },
];

/** Visible projects only. */
export const PROJECTS: Project[] = ALL_PROJECTS.filter((project) => project.show);
