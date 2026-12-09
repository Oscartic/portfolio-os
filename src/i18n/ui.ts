export const languages = {
  en: 'English',
  es: 'Español',
} as const;

export const defaultLang = 'en';

export type Lang = keyof typeof languages;

export const ui = {
  en: {
    // Accesibilidad
    'a11y.skipToContent': 'Skip to content',

    // Metadatos
    'meta.description': 'Portfolio of Oscar Ballesteros',
    'meta.image-alt': 'Oscar Ballesteros, Software Engineer',

    // Navegación
    'nav.home': 'Home',
    'nav.work': 'Work',
    'nav.experience': 'Experience',
    'nav.writing': 'Writing',
    'nav.now': 'Now',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.main': 'Main navigation',

    // Selector de idioma
    'lang.switch': 'Language',

    // Hero
    'hero.eyebrow': 'Santiago, Chile · UTC−3 · full overlap with US hours',
    'hero.title': 'I build the interfaces where people and AI work together.',
    'hero.intro': 'Senior Frontend Engineer with 5+ years shipping products used across Latin America at Mercado Libre and Falabella. Now focused on AI-powered products: LLM integrations, streaming and agent UIs, and making AI features fast, reliable, and actually usable.', 
    'hero.cta.work': 'See my work',
    'hero.cta.cv': 'Download CV',
    'path.label': 'Career path',

    // Work
    'work.title': 'Selected work',
    'work.formula': 'Problem → solution → result', 
    'work.result': 'Result',
    'work.case': 'Read the case study',
    'work.demo': 'Live demo',
    'work.source': 'Source code',

    // Experience
    'exp.title': 'Experience',
    'exp.intro': 'Five years across e-commerce, customer service and industrial software.',
    'exp.cv': 'Download full CV',
    'exp.education': 'Education',
    'exp.present': 'Present',

    // Now
    'now.eyebrow': 'Now',
    'now.title': "What I'm focused on",

    // Contact
    'contact.title': "Let's build something together.",
    'contact.text': "I'm looking for my next challenge as a Software Engineer on teams building AI-powered products, remote or hybrid in Santiago. If you have a project or an opening where I'd be a good fit, send me a message and I'll get back to you soon.",
    'contact.send': 'Email me', 
    //Stats 
    'stats.label': 'Key figures',

    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.built': 'Built with Astro',
  },
  es: {
    // Accesibilidad
    'a11y.skipToContent': 'Saltar al contenido',

    // Metadatos
    'meta.description': 'Portfolio de Oscar Ballesteros',
    'meta.image-alt': 'Oscar Ballesteros, Software Engineer',

    // Navegación
    'nav.home': 'Inicio',
    'nav.work': 'Trabajo',
    'nav.experience': 'Experiencia',
    'nav.writing': 'Escritos',
    'nav.now': 'Ahora',
    'nav.about': 'Sobre mí',
    'nav.contact': 'Contacto',
    'nav.main': 'Navegación principal',

    // Selector de idioma
    'lang.switch': 'Idioma',

    // Hero
    'hero.eyebrow': 'Santiago, Chile · UTC−3 · horario compatible con EE. UU.',
    'hero.title': 'Diseño y desarrollo las interfaces donde las personas y la IA colaboran.',
    'hero.intro': 'Ingeniero frontend sénior con más de 5 años de experiencia lanzando productos utilizados en toda América Latina, en empresas como Mercado Libre y Falabella. Actualmente, me centro en productos basados ​​en IA: integraciones de LLM, interfaces para sistemas de streaming y agentes, y en lograr que las funcionalidades de IA sean rápidas, fiables y realmente útiles.',
    'hero.cta.work': 'Ver mi trabajo',
    'hero.cta.cv': 'Descargar CV',
    'path.label': 'Trayectoria',

    // Work
    'work.title': 'Trabajo destacado',
    'work.formula': 'Problema → solución → resultado',
    'work.result': 'Resultado',
    'work.case': 'Leer el caso de estudio',
    'work.demo': 'Demo en vivo',
    'work.source': 'Código fuente',

    // Experience
    'exp.title': 'Experiencia',
    'exp.intro': 'Cinco años en e-commerce, atención al cliente y productos software.',
    'exp.cv': 'Descargar CV completo',
    'exp.education': 'Formación',
    'exp.present': 'Actualidad',

    // Now
    'now.eyebrow': 'Ahora',
    'now.title': 'En qué estoy enfocado',

    // Contact
    'contact.title': 'Construyamos algo juntos.',
    'contact.text': 'Busco mi próximo desafío como Software Engineer en equipos que construyen productos con IA, de forma remota o híbrida en Santiago. Si tienes un proyecto o una vacante donde encaje, escríbeme y te respondo pronto.',
    'contact.send': 'Escríbeme',

        //Stats 
    'stats.label': 'Key figures',

    // Footer
    'footer.rights': 'Todos los derechos reservados.',
    'footer.built': 'Hecho con Astro',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)[typeof defaultLang];
