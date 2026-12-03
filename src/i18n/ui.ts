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
    'hero.eyebrow': '[ROLE · CITY]', // TODO
    'hero.title': '[YOUR HEADLINE]', // TODO
    'hero.intro': '[Two sentences: what you do and for whom.]', // TODO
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
    'exp.intro': '[One sentence summing up your career.]', // TODO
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
    'hero.eyebrow': '[ROL · CIUDAD]', // TODO
    'hero.title': '[TU TITULAR]', // TODO
    'hero.intro': '[Dos frases: qué haces y para quién.]', // TODO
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
    'exp.intro': '[Una frase que resuma tu trayectoria.]', // TODO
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
