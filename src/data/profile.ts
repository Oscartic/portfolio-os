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
    en: '/cv/OscarBallesteros-cv.pdf',
    es: '/cv/OscarBallesteros-cv[es].pdf',
  },
};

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
    slug: 'lotostack',
    meta: { en: 'Side project · 2026', es: 'Proyecto personal · 2026' },
    title: { en: 'LotoStack', es: 'LotoStack' },
    body: {
      en: "A full-stack app built on Chilean lottery results. I'm adding an AI assistant that answers questions about the data in plain language, and testing with backtesting whether a model can predict draws better than chance.",
      es: 'App full stack construida sobre los resultados de la lotería chilena. Estoy sumando un asistente con IA que responde preguntas sobre los datos en lenguaje natural, y probando con backtesting si un modelo puede predecir sorteos mejor que el azar.',
    },
    // TODO: when the experiment is done → '5,469 draws · model vs. chance: 0.87 vs 0.88 hits (p = …)'
    result: { en: '5,469 draws collected and analyzed', es: '5.469 sorteos recopilados y analizados' },
    stack: 'NestJS · React · PostgreSQL · LLM (text-to-SQL)',
    demoUrl: undefined,   // TODO: add once deployed
    sourceUrl: undefined, // TODO: link the exact repo (e.g. https://github.com/Oscartic/lotostack) if it's public
},
  {
    slug: 'CX-Actions [SDK]',
    meta: { en: 'Mercado Libre · 2026', es: 'Mercado Libre · 2026' },
    title: { en: 'A React hooks SDK for customer-service actions', es: 'Un SDK de hooks de React para las acciones de atención' },
    body: {
      en: 'Designed and built an SDK of React hooks that lets any customer-service frontend list, run and hide case actions with just a case ID and an origin. It is event-driven: the SDK never calls an API — a central hub decides which actions exist, who may run them, and runs them. Every call carries its origin and reason, so actions can be audited.', 
      es: 'Diseñé y construí un SDK de hooks de React que permite a cualquier frontend de atención listar, ejecutar y ocultar acciones de un caso con solo un ID de caso y un origen. Funciona por eventos: el SDK nunca llama a una API — un hub central decide qué acciones existen, quién puede ejecutarlas y las ejecuta. Cada llamada registra su origen y motivo, así las acciones se pueden auditar.',
    },
    result: {
      en: 'A single, standardized contract for all CX widgets — used by 5 teams, eliminating friction related to API permissions.', // TODO
      es: 'un solo contrato tipado para todos los widgets de CX · 5 equipos que lo usan eliminando fricciones de permisos de API', // TODO
    },
    stack: 'React hooks · Event-driven · Lerna monorepo · Rollup · Jest',
    sourceUrl: 'https://github.com/[YOUR USER]/[REPO]', 
    dark: true,
  },
  {
    slug: 'Mercado Libre - rep states',
    meta: { en: 'Mercado Libre · 2024', es: 'Mercado Libre · 2024' },
    title: { en: 'Live agent status, right in the service hub', es: 'Estado del ejecutivo en vivo, dentro del hub de atención' }, // TODO
    body: {
      en: 'Built a navbar status indicator for customer service reps: current state with a live timer, the next scheduled state, and a one-click switcher — no more jumping to another tool. It syncs every 10 seconds with other systems and shipped behind a feature flag.', // TODO
      es: 'Construí un indicador de estado en la barra de navegación para los ejecutivos de atención: estado actual con cronómetro en vivo, el próximo estado programado y un selector para cambiarlo sin salir a otra herramienta. Se sincroniza cada 10 segundos con otros sistemas y se lanzó detrás de un feature flag.', // TODO
    },
    result: {
      en: 'Became the only way reps manage their status — 100% adoption across 130k+ customer service reps',
      es: 'Se convirtió en la única forma de gestionar estados — 100% de adopción entre 130k+ ejecutivos de atención',
    },
    stack: 'React · Custom hooks · Node.js BFF · Feature flags',
    caseUrl: { en: '/en/work/project-one/', es: '/es/work/project-one/' },
    demoUrl: 'https://[DEMO URL]',
    sourceUrl: 'https://github.com/[YOUR USER]/[REPO]',
  },
  {
    slug: 'Falabella - support app', 
    meta: { en: 'Falabella · 2022', es: 'Falabella · 2022' }, 
    title: { en: 'A self-service support console for the order middleware', es: 'Consola de soporte autoservicio para el middleware de órdenes' },
    body: {
      en: 'Built the operations console for the middleware that processes orders, stock and prices for Falabella and Sodimac across 7 tenants in 4 countries. Support can detect, investigate, re-queue and verify orders in bulk — without touching the database or asking developers for help.',
      es: 'Construí la consola de operaciones del middleware que procesa órdenes, stock y precios de Falabella y Sodimac en 7 tenants y 4 países. Soporte puede detectar, investigar, reencolar y verificar órdenes de forma masiva, sin tocar la base de datos ni pedir ayuda a desarrollo.',
    },
    result: {
      en: 'Development team stopped handling first-level support · resolution time reduced by 70%',
      es: 'Desarrollo dejó de atender el soporte de primer nivel · se disminuye en un 70% el tiempo de resolución',
    },
    stack: 'Next.js (static export) · Azure Functions BFF · JWT + per-country roles',
    sourceUrl: 'https://github.com/[YOUR USER]/[REPO]',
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
    role: { en: 'Full Stack Developer', es: 'Full Stack Developer' },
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
/* Path                                                               */
/* ------------------------------------------------------------------ */
export const path: PathStep[] = [
  {
    step: '01',
    meta: { en: 'Core · 5+ years', es: 'Base · 5+ años' },
    title: { en: 'Frontend engineering', es: 'Ingeniería frontend' },
    stack: {
      en: 'React · TypeScript · Next.js · Microfrontends',
      es: 'React · TypeScript · Next.js · Microfrontends',
    },
  },
  {
    step: '02',
    meta: { en: 'End to end', es: 'De punta a punta' },
    title: { en: 'APIs, BFFs & services', es: 'APIs, BFFs y servicios' },
    stack: {
      en: 'Node.js · NestJS · Ruby on Rails · AWS',
      es: 'Node.js · NestJS · Ruby on Rails · AWS',
    },
  },
  {
    step: '03',
    meta: { en: 'Now building', es: 'Construyendo ahora' },
    title: { en: 'AI-powered products', es: 'Productos con IA' },
    stack: {
      en: 'LLM APIs · RAG · Agents · Streaming UIs',
      es: 'APIs de LLM · RAG · Agentes · UIs con streaming',
    },
    current: true,
  },
];

/* ------------------------------------------------------------------ */
/* Now (what you are doing right now)                                 */
/* ------------------------------------------------------------------ */

export const now: Now = {
  updated: '2026-12-02', // TODO: actualízala cada vez que cambies la lista
  items: {
    en: [
    "Building with AI: adding an assistant to LotoStack that answers questions about the data in plain language (text-to-SQL), with validation and safety limits.",
    "Testing a hypothesis properly: can a model predict the lottery? I'm measuring it with backtesting against chance. Spoiler: probably not, and I'll document why.",
    "Reading AI Engineering and experimenting with local models, to understand what's behind the APIs I integrate.",
    "Going deeper on system design and AWS, to make better end-to-end architecture decisions."
    ],
    es: [
      'Construyendo con IA: sumo a LotoStack un asistente que responde preguntas sobre los datos en lenguaje natural (text-to-SQL), con validación y límites de seguridad.',
      'Probando una hipótesis con rigor: ¿puede un modelo predecir la lotería? Lo estoy midiendo con backtesting contra el azar. Spoiler: probablemente no, y voy a documentar por qué.', // TODO
      'Leyendo AI Engineering y experimentando con modelos locales, para entender qué hay detrás de las APIs que integro.',
      'Profundizando en diseño de sistemas y AWS, para tomar mejores decisiones de arquitectura de punta a punta.'
    ],
  },
};
