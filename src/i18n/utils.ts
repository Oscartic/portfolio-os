import { ui, defaultLang, type Lang, type UIKey } from './ui';

/**
 * Devuelve una función t(key) para el idioma dado.
 * Una clave que no exista en ui.ts es un error de compilación.
 * Si el idioma no tiene la clave, usa el texto del idioma por defecto.
 */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    const strings: Partial<Record<UIKey, string>> = ui[lang];
    return strings[key] ?? ui[defaultLang][key];
  };
}
