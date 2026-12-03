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
  github: string;
  linkedin: string;
  /** Ruta al CV en PDF de cada idioma, dentro de /public. */
  cv: L;
}

export interface PathStep {
  /** Etiqueta corta del paso: '01', '02'… o un año. */
  step: string;
  /** Fechas y contexto, p. ej. '2019–2021 · Agencia'. */
  meta: L;
  /** Rol o hito. */
  title: L;
  /** Tecnologías o resumen de una línea. */
  stack: L;
  /** true en el paso actual: el Hero lo resalta. */
  current?: boolean;
}

export interface Stat {
  value: string;
  label: L;
}

export interface Project {
  slug: string;
  /** Línea pequeña sobre el título, p. ej. '2026 · Lead developer'. */
  meta: L;
  title: L;
  /** Una o dos frases: el problema y lo que construiste. */
  body: L;
  /** Resultado medible del proyecto. */
  result: L;
  /** Tecnologías en una línea, p. ej. 'Astro · TypeScript · Postgres'. */
  stack: string;
  /** Caso de estudio en tu web, una URL por idioma. */
  caseUrl?: L;
  demoUrl?: string;
  sourceUrl?: string;
  /** Tarjeta con fondo oscuro para destacar un proyecto. */
  dark?: boolean;
}

export interface Job {
  company: string;
  role: L;
  /** Fecha de inicio ya escrita en cada idioma, p. ej. { en: 'Jan 2024', es: 'ene 2024' }. */
  start: L;
  /** Fecha de fin en cada idioma; null si es el trabajo actual (se muestra "Present"/"Actualidad"). */
  end: L | null;
  summary: L;
  highlights: L<string[]>;
}

export interface Study {
  school: string;
  program: L;
  /** Años en texto, p. ej. '2016–2020'. */
  years: string;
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
  github: 'https://github.com/[YOUR USER]', // TODO
  linkedin: 'https://www.linkedin.com/in/[YOUR USER]', // TODO
  cv: {
    en: '/cv/[YOUR-CV-EN].pdf', // TODO: pon el PDF en public/cv/
    es: '/cv/[TU-CV-ES].pdf', // TODO: pon el PDF en public/cv/
  },
};

/* ------------------------------------------------------------------ */
/* Trayectoria (columna derecha del Hero)                              */
/* ------------------------------------------------------------------ */

export const path: PathStep[] = [
  {
    step: '01',
    meta: { en: '[YEARS] · [CONTEXT]', es: '[AÑOS] · [CONTEXTO]' }, // TODO
    title: { en: '[FIRST ROLE OR MILESTONE]', es: '[PRIMER ROL O HITO]' }, // TODO
    stack: { en: '[TECH, TECH]', es: '[TECH, TECH]' }, // TODO
  },
  {
    step: '02',
    meta: { en: '[YEARS] · [CONTEXT]', es: '[AÑOS] · [CONTEXTO]' }, // TODO
    title: { en: '[NEXT ROLE OR MILESTONE]', es: '[SIGUIENTE ROL O HITO]' }, // TODO
    stack: { en: '[TECH, TECH]', es: '[TECH, TECH]' }, // TODO
  },
  {
    step: '03',
    meta: { en: '[YEAR]–now · [CONTEXT]', es: '[AÑO]–hoy · [CONTEXTO]' }, // TODO
    title: { en: '[CURRENT ROLE]', es: '[ROL ACTUAL]' }, // TODO
    stack: { en: '[TECH, TECH]', es: '[TECH, TECH]' }, // TODO
    current: true,
  },
];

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
    meta: { en: '[YEAR] · [YOUR ROLE]', es: '[AÑO] · [TU ROL]' }, // TODO
    title: { en: '[PROJECT NAME]', es: '[NOMBRE DEL PROYECTO]' }, // TODO
    body: {
      en: '[One or two sentences: the problem and what you built.]', // TODO
      es: '[Una o dos frases: el problema y lo que construiste.]', // TODO
    },
    result: {
      en: '[YOUR METRIC], e.g. load time cut by 40%', // TODO
      es: '[TU MÉTRICA], p. ej. tiempo de carga un 40% menor', // TODO
    },
    stack: '[TECH] · [TECH] · [TECH]', // TODO
    caseUrl: { en: '/en/work/project-one/', es: '/es/work/project-one/' }, // TODO (u omítelo si no hay caso de estudio)
    demoUrl: 'https://[DEMO URL]', // TODO (u omítelo)
    sourceUrl: 'https://github.com/[YOUR USER]/[REPO]', // TODO (u omítelo)
    dark: true,
  },
  {
    slug: 'project-two', // TODO
    meta: { en: '[YEAR] · [YOUR ROLE]', es: '[AÑO] · [TU ROL]' }, // TODO
    title: { en: '[PROJECT NAME]', es: '[NOMBRE DEL PROYECTO]' }, // TODO
    body: {
      en: '[One or two sentences: the problem and what you built.]', // TODO
      es: '[Una o dos frases: el problema y lo que construiste.]', // TODO
    },
    result: {
      en: '[YOUR METRIC]', // TODO
      es: '[TU MÉTRICA]', // TODO
    },
    stack: '[TECH] · [TECH]', // TODO
    sourceUrl: 'https://github.com/[YOUR USER]/[REPO]', // TODO (u omítelo)
  },
];

/* ------------------------------------------------------------------ */
/* Experiencia                                                         */
/* ------------------------------------------------------------------ */

export const experience: Job[] = [
  {
    company: '[COMPANY]', // TODO
    role: { en: '[JOB TITLE]', es: '[PUESTO]' }, // TODO
    start: { en: '[MON YYYY]', es: '[MES AAAA]' }, // TODO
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
    start: { en: '[MON YYYY]', es: '[MES AAAA]' }, // TODO
    end: { en: '[MON YYYY]', es: '[MES AAAA]' }, // TODO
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
    school: '[UNIVERSITY]', // TODO
    program: { en: '[DEGREE]', es: '[TITULACIÓN]' }, // TODO
    years: '[YYYY]–[YYYY]', // TODO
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
