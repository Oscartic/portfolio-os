import type { Lang } from '../i18n/ui';

export type L<T = string> = Record<Lang, T>;

/* ------------------------------------------------------------------ */
/* Typos                                                               */
/* ------------------------------------------------------------------ */

export interface Contact {
  email: string;
  location: L;
  availability: L;
  github: string;
  linkedin: string;
  cv: L;
}

export interface PathStep {
  step: string;
  meta: L;
  title: L;
  stack: L;
  current?: boolean;
}

export interface Stat {
  value: string;
  label: L;
}

export interface Project {
  slug: string;
  meta: L;
  title: L;
  body: L;
  result: L;
  stack: string;
  caseUrl?: L;
  demoUrl?: string;
  sourceUrl?: string;
  dark?: boolean;
}

export interface Job {
  company: string;
  role: L;
  start: L;
  end: L | null;
  summary: L;
  highlights: L<string[]>;
}

export interface Study {
  school: string;
  program: L;
  years: string;
}

export interface Now {
  updated: string;
  items: L<string[]>;
}

/* ------------------------------------------------------------------ */
/* Contact                                                           */
/* ------------------------------------------------------------------ */

export const contact: Contact = {
  email: 'Oscartic@gmail.com',
  location: {
    en: 'Santiago RM, Chile',
    es: 'Santiago RM, Chile',
  },
  availability: {
    en: 'Open to new opportunities',
    es: 'Abierto a nuevas oportunidades',
  },
  github: 'https://github.com/oscartic',
  linkedin: 'https://www.linkedin.com/in/oscarballesteros',
  cv: {
    en: '/cv/[YOUR-CV-EN].pdf', //* public/cv/
    es: '/cv/[TU-CV-ES].pdf', //* public/cv/
  },
};

/* ------------------------------------------------------------------ */
/* Path                            */
/* ------------------------------------------------------------------ */

export const path: PathStep[] = [
  {
    step: '01',
    meta: { en: '2017 → today', es: '2017 → Hoy' },
    title: { en: 'FRONT-END DEVELOPER', es: 'DESARROLLADOR FRONT-END' },
    stack: { en: 'React · TypeScript · Microfrontends', es: 'React · TypeScript · Microfrontends' },
  },
  {
    step: '02',
    meta: { en: '[YEARS] ·Full stack', es: 'Full stack' },
    title: { en: 'Api - Services - Monoliths', es: 'Apis - Servicios - Monolitos' },
    stack: { en: 'Node.js · NestJS · Ruby on Rails', es: 'Node.js · NestJS · Ruby on Rails' },
  },
  {
    step: '03',
    meta: { en: 'learning now', es: 'Aprendiendo ahora' },
    title: { en: 'Cloud & platform', es: 'Cloud & platform' },
    stack: { en: 'AWS · system design', es: 'AWS · system design' },
    current: true,
  },
];

/* ------------------------------------------------------------------ */
/* Stats                                                             */
/* ------------------------------------------------------------------ */

export const stats: Stat[] = [
  {
    value: '5+',
    label: { en: 'years of experience building software', es: 'años de experiencia construyendo software' },
  },
  {
    value: '130K+',
    label: { en: 'customer service reps tracked by a module I built at Mercado Libre', es: 'ejecutivos de atención medidos por un módulo que construí en Mercado Libre' },
  },
  {
    value: '4',
    label: { en: 'countries kept in sync — stock, prices and products for Falabella, Sodimac and Linio', es: 'países sincronizados — stock, precios y productos de Falabella, Sodimac y Linio' }, // TODO
  },
   {
    value: '5',
    label: { en: 'companies, from startups to the largest e-commerce in LatAm', es: 'empresas, desde startups hasta el mayor e-commerce de Latinoamérica' }, // TODO
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                           */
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
/* Experience                                                         */
/* ------------------------------------------------------------------ */

export const experience: Job[] = [
  {
    company: 'Mercado Libre',
    role: { en: 'Software Engineer', es: 'Software Engineer' },
    start: { en: 'Dec 2022', es: 'Dic 2022' },
    end: null, // null if is the current job
    summary: {
      en: 'Performance-metrics module for 130K+ reps, AI-assisted CRM features, microfrontend integrations.',
      es: 'Módulo de métricas para más de 130K ejecutivos, funciones de IA en el CRM, integraciones de microfrontends.',
    },
    highlights: {
      en: ['[Achievement with YOUR METRIC]', '[Achievement]'], // TODO
      es: ['[Logro con TU MÉTRICA]', '[Logro]'], // TODO
    },
  },
  {
    company: 'Falabella FTC',
    role: { en: '', es: 'Full Stack Developer' },
    start: { en: 'Nov 2021', es: 'Nov 2021' },
    end: { en: 'Nov 2022', es: 'Nov 2022' },
    summary: {
      en: 'Catalog-sync middleware for three brands in four countries; automation of manual processes.',
      es: 'Middleware de sincronización de catálogo para tres marcas en cuatro países; automatización de procesos manuales.',
    },
    highlights: {
      en: ['[Achievement with YOUR METRIC]'], // TODO
      es: ['[Logro con TU MÉTRICA]'], // TODO
    },
  },
  {
    company: 'TacTech (Falabella)',
    role: { en: 'Full Stack Developer', es: 'Full Stack Developer' },
    start: { en: 'Jul 2020', es: 'Jul 2020' },
    end: { en: 'Oct 2021', es: 'Oct 2021' },
    summary: {
      en: 'Seller Vendor Link, a React tool with a BFF serving sellers in Chile, Colombia and Peru.',
      es: 'Seller Vendor Link, herramienta React con BFF para vendedores de Chile, Colombia y Perú.',
    },
    highlights: {
      en: ['[Achievement with YOUR METRIC]'], // TODO
      es: ['[Logro con TU MÉTRICA]'], // TODO
    },
  },
  {
    company: 'Abstract',
    role: { en: 'Full Stack Developer', es: 'Full Stack Developer' },
    start: { en: 'Sep 2018', es: 'Sep 2018' },
    end: { en: 'Jun 2020', es: 'Jun 2020' },
    summary: {
      en: 'Greenhouse-gas monitoring for salmon-farm pontoons, a vending-machine platform and a site with payments.',
      es: 'Monitoreo de gases en pontones salmoneros, plataforma de máquinas expendedoras y un sitio con pasarela de pago.',
    },
    highlights: {
      en: ['[Achievement with YOUR METRIC]'], // TODO
      es: ['[Logro con TU MÉTRICA]'], // TODO
    },
  },
  {
    company: 'Pronueva',
    role: { en: 'Full Stack Developer', es: 'Full Stack Developer' },
    start: { en: 'Jun 2017', es: 'Jun 2017' },
    end: { en: 'Aug 2018', es: 'Ago 2018' },
    summary: {
      en: 'WAKI, a shift-scheduling app for hospitality with a React calendar and industry rules.',
      es: 'WAKI, aplicación de programación de turnos para la industria hotelera con un calendario React y reglas de la industria.',
    },
    highlights: {
      en: ['[Achievement with YOUR METRIC]'], // TODO
      es: ['[Logro con TU MÉTRICA]'], // TODO
    },
  },
];

/* ------------------------------------------------------------------ */
/* Study                                                              */
/* ------------------------------------------------------------------ */

export const education: Study[] = [
  {
    school: 'MIT xPro',
    program: { en: 'Full Stack Development (MERN)', es: 'Full Stack Development (MERN)' },
    years: '2021–2022',
  },
  {
    school: 'INACAP',
    program: { en: 'Computer Engineering', es: 'Ingeniería en Informática' },
    years: '2013–2018',
  },
];

/* ------------------------------------------------------------------ */
/* Now (what you are doing right now)                                 */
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
