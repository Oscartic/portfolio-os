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
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.label': 'Main navigation',

    // Selector de idioma
    'lang.switch': 'Language',

    // Footer
    'footer.rights': 'All rights reserved.',
  },
  es: {
    // Accesibilidad
    'a11y.skipToContent': 'Saltar al contenido',

    // Metadatos
    'meta.description': 'Portfolio de Oscar Ballesteros',

    // Navegación
    'nav.home': 'Inicio',
    'nav.work': 'Trabajo',
    'nav.about': 'Sobre mí',
    'nav.contact': 'Contacto',
    'nav.label': 'Navegación principal',

    // Selector de idioma
    'lang.switch': 'Idioma',

    // Footer
    'footer.rights': 'Todos los derechos reservados.',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)[typeof defaultLang];
