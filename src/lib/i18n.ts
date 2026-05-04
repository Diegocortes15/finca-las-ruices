export type Locale = 'es' | 'en';

export const LOCALES: readonly Locale[] = ['es', 'en'] as const;
export const DEFAULT_LOCALE: Locale = 'es';

export function getLocaleFromUrl(url: URL): Locale {
  const segment = url.pathname.split('/').filter(Boolean)[0];
  return segment === 'en' ? 'en' : 'es';
}

export function getAlternateUrl(url: URL, target: Locale): string {
  const path = url.pathname;
  if (target === 'es') {
    return path.replace(/^\/en(\/|$)/, '/');
  }
  return path.startsWith('/en') ? path : `/en${path === '/' ? '' : path}`;
}

const dictionary = {
  es: {
    'nav.story': 'Historia',
    'nav.farm': 'La finca',
    'nav.process': 'Proceso',
    'nav.product': 'Café',
    'nav.contact': 'Pedir',
    'cta.whatsapp': 'Pedir por WhatsApp',
    'cta.story': 'Conoce nuestra historia',
    'cookies.message': 'Usamos cookies de Google Maps para mostrar la ubicación de la finca.',
    'cookies.accept': 'Aceptar',
    'cookies.decline': 'Solo lo esencial',
    'lang.switch': 'English',
    'footer.madeWith': 'Hecho con amor desde Gama, Cundinamarca',
  },
  en: {
    'nav.story': 'Story',
    'nav.farm': 'The farm',
    'nav.process': 'Process',
    'nav.product': 'Coffee',
    'nav.contact': 'Order',
    'cta.whatsapp': 'Order on WhatsApp',
    'cta.story': 'Discover our story',
    'cookies.message': 'We use Google Maps cookies to show the farm location.',
    'cookies.accept': 'Accept',
    'cookies.decline': 'Essential only',
    'lang.switch': 'Español',
    'footer.madeWith': 'Made with love from Gama, Cundinamarca',
  },
} as const;

export type TranslationKey = keyof (typeof dictionary)['es'];

export function t(locale: Locale, key: TranslationKey): string {
  return dictionary[locale][key];
}
