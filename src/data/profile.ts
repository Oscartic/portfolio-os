import type { Lang } from '../i18n/ui';

/** Valor bilingüe: un campo por idioma. Si falta uno, TypeScript da error. */
export type L<T = string> = Record<Lang, T>;

/* ------------------------------------------------------------------ */
/* Tipos                                                               */
/* ------------------------------------------------------------------ */

export interface Contact {
  email: string;
  location: L;
  availability: L;
  links: { label: string; url: string }[];
}

export interface Stat {
  value: string;
  label: L;
}

export interface Project {
  slug: string;
  title: L;
  summary: L;
  role: L;
  year: number;
  stack: string[];
  /** Resultado medible del proyecto. */
  outcome: L;
  url?: string;
}

export interface Job {
  company: string;
  role: L;
  /** Formato AAAA-MM. */
  start: string;
  /** Formato AAAA-MM; null si es el trabajo actual. */
  end: string | null;
  summary: L;
  highlights: L<string[]>;
}

export interface Study {
  institution: string;
  degree: L;
  start: number;
  end: number;
}

export interface Now {
  /** Fecha de la última actualización, AAAA-MM-DD. */
  updated: string;
  items: L<string[]>;
}

/* ------------------------------------------------------------------ */
/* Contacto                                                            */
/* ------------------------------------------------------------------ */

export const contact: Contact = {
  email: '[YOUR EMAIL]', // TODO
  location: {
    en: '[YOUR CITY, COUNTRY]', // TODO
    es: '[TU CIUDAD, PAÍS]', // TODO
  },
  availability: {
    en: 'Open to new opportunities', // TODO: confirm
    es: 'Abierto a nuevas oportunidades', // TODO: confirm
  },
  links: [
    { label: 'GitHub', url: 'https://github.com/[YOUR USER]' }, // TODO
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/[YOUR USER]' }, // TODO
  ],
};

/* ------------------------------------------------------------------ */
/* Cifras destacadas                                                   */
/* ------------------------------------------------------------------ */

export const stats: Stat[] = [
  {
    value: '[N]+', // TODO
    label: { en: 'years of experience', es: 'años de experiencia' },
  },
  {
    value: '[N]', // TODO
    label: { en: 'projects shipped', es: 'proyectos lanzados' },
  },
  {
    value: '[YOUR METRIC]', // TODO
    label: { en: '[WHAT IT MEASURES]', es: '[QUÉ MIDE]' }, // TODO
  },
];

/* ------------------------------------------------------------------ */
/* Proyectos                                                           */
/* ------------------------------------------------------------------ */

export const work: Project[] = [
  {
    slug: 'project-one', // TODO
    title: { en: '[PROJECT NAME]', es: '[NOMBRE DEL PROYECTO]' }, // TODO
    summary: {
      en: '[One sentence: the problem and what you built.]', // TODO
      es: '[Una frase: el problema y lo que construiste.]', // TODO
    },
    role: { en: '[YOUR ROLE]', es: '[TU ROL]' }, // TODO
    year: 2026, // TODO
    stack: ['[TECH]', '[TECH]'], // TODO
    outcome: {
      en: '[YOUR METRIC], e.g. load time cut by 40%', // TODO
      es: '[TU MÉTRICA], p. ej. tiempo de carga un 40% menor', // TODO
    },
    url: 'https://[PROJECT URL]', // TODO (u omítelo si no hay enlace)
  },
  {
    slug: 'project-two', // TODO
    title: { en: '[PROJECT NAME]', es: '[NOMBRE DEL PROYECTO]' }, // TODO
    summary: {
      en: '[One sentence: the problem and what you built.]', // TODO
      es: '[Una frase: el problema y lo que construiste.]', // TODO
    },
    role: { en: '[YOUR ROLE]', es: '[TU ROL]' }, // TODO
    year: 2025, // TODO
    stack: ['[TECH]', '[TECH]'], // TODO
    outcome: {
      en: '[YOUR METRIC]', // TODO
      es: '[TU MÉTRICA]', // TODO
    },
  },
];

/* ------------------------------------------------------------------ */
/* Experiencia                                                         */
/* ------------------------------------------------------------------ */

export const experience: Job[] = [
  {
    company: '[COMPANY]', // TODO
    role: { en: '[JOB TITLE]', es: '[PUESTO]' }, // TODO
    start: '2024-01', // TODO
    end: null, // TODO: null si es el trabajo actual
    summary: {
      en: '[What the team does and what you own.]', // TODO
      es: '[Qué hace el equipo y de qué te encargas.]', // TODO
    },
    highlights: {
      en: ['[Achievement with YOUR METRIC]', '[Achievement]'], // TODO
      es: ['[Logro con TU MÉTRICA]', '[Logro]'], // TODO
    },
  },
  {
    company: '[COMPANY]', // TODO
    role: { en: '[JOB TITLE]', es: '[PUESTO]' }, // TODO
    start: '2021-06', // TODO
    end: '2023-12', // TODO
    summary: {
      en: '[What the team does and what you owned.]', // TODO
      es: '[Qué hacía el equipo y de qué te encargabas.]', // TODO
    },
    highlights: {
      en: ['[Achievement with YOUR METRIC]'], // TODO
      es: ['[Logro con TU MÉTRICA]'], // TODO
    },
  },
];

/* ------------------------------------------------------------------ */
/* Formación                                                           */
/* ------------------------------------------------------------------ */

export const education: Study[] = [
  {
    institution: '[UNIVERSITY]', // TODO
    degree: { en: '[DEGREE]', es: '[TITULACIÓN]' }, // TODO
    start: 2016, // TODO
    end: 2020, // TODO
  },
];

/* ------------------------------------------------------------------ */
/* Ahora (qué estás haciendo en este momento)                          */
/* ------------------------------------------------------------------ */

export const now: Now = {
  updated: '2026-12-02', // TODO: actualízala cada vez que cambies la lista
  items: {
    en: [
      'Building this portfolio with Astro',
      '[WHAT YOU ARE LEARNING]', // TODO
      '[WHAT YOU ARE READING OR WORKING ON]', // TODO
    ],
    es: [
      'Construyendo este portfolio con Astro',
      '[QUÉ ESTÁS APRENDIENDO]', // TODO
      '[QUÉ ESTÁS LEYENDO O EN QUÉ TRABAJAS]', // TODO
    ],
  },
};
