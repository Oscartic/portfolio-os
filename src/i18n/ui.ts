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
    'hero.title': "I build fast, reliable frontends — and I'm learning the cloud they run on.",
    'hero.intro': 'Senior Frontend Engineer moving into cloud & platform engineering. 8+ years shipping products used across Latin America, most recently at Mercado Libre and Falabella.', 
    'hero.cta.work': 'See my work',
    'hero.cta.cv': 'Download CV',
    'path.label': 'Career path',

    // Work
    'work.title': 'Selected work',
    'work.formula': 'Problem → solution → result', // TODO: confirm
    'work.result': 'Result',
    'work.case': 'Read the case study',
    'work.demo': 'Live demo',
    'work.source': 'Source code',

    // Experience
    'exp.title': 'Experience',
    'exp.intro': 'Five years across e-commerce, customer service and industrial software.', // TODO
    'exp.cv': 'Download full CV',
    'exp.education': 'Education',
    'exp.present': 'Present',

    // Now
    'now.eyebrow': 'Now',
    'now.title': 'What I’m up to',

    // Contact
    'contact.title': 'Let’s talk',
    'contact.text': '[One sentence: what kind of work or conversations you are open to.]', // TODO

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
    'hero.title': 'Construyo frontends rápidos y confiables — y estoy aprendiendo la nube donde corren.',
    'hero.intro': 'Senior Frontend Engineer en transición hacia cloud y plataforma. Más de 8 años construyendo productos usados en toda Latinoamérica, más recientemente en Mercado Libre y Falabella.',
    'hero.cta.work': 'Ver mi trabajo',
    'hero.cta.cv': 'Descargar CV',
    'path.label': 'Trayectoria',

    // Work
    'work.title': 'Trabajo destacado',
    'work.formula': 'Problema → solución → resultado', // TODO: confirm
    'work.result': 'Resultado',
    'work.case': 'Leer el caso de estudio',
    'work.demo': 'Demo en vivo',
    'work.source': 'Código fuente',

    // Experience
    'exp.title': 'Experiencia',
    'exp.intro': 'Cinco años en e-commerce, atención al cliente y productos software.', // TODO
    'exp.cv': 'Descargar CV completo',
    'exp.education': 'Formación',
    'exp.present': 'Actualidad',

    // Now
    'now.eyebrow': 'Ahora',
    'now.title': 'En qué estoy ahora',

    // Contact
    'contact.title': 'Hablemos',
    'contact.text': '[Una frase: qué tipo de trabajo o conversaciones te interesan.]', // TODO

        //Stats 
    'stats.label': 'Key figures',

    // Footer
    'footer.rights': 'Todos los derechos reservados.',
    'footer.built': 'Hecho con Astro',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)[typeof defaultLang];
