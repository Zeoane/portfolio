/** Shows the references section when true. */
export const SHOW_REFERENCES = false;

export interface Reference {
  /** Translation key in public/i18n (references.<key>). */
  key: string;
  /** Shared project name. */
  project: string;
  /** LinkedIn URL, empty hides the link. */
  linkedinUrl: string;
}

/** Colleague references from team projects. */
export const REFERENCES: Reference[] = [
  { key: 'r1', project: 'DABubble', linkedinUrl: '' },
  { key: 'r2', project: 'Join', linkedinUrl: '' },
  { key: 'r3', project: 'Code à Cuisine', linkedinUrl: '' },
];
