import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Dynamically load translations
const importAllTranslations = () => {
  const context = require.context('./translations', false, /\.json$/);
  const resources = {};

  context.keys().forEach((key) => {
    const langCode = key.match(/\/([a-z\-]+)\.json$/i)[1];
    const [language, country] = langCode.split('-');
    const normalizedLangCode = country
      ? `${language}-${country.toUpperCase()}`
      : language;

    resources[normalizedLangCode] = { translation: context(key) };
  });

  return resources;
};

const resources = importAllTranslations();

const isServer = typeof window === 'undefined';

if (!isServer) {
  i18n.use(LanguageDetector);
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    // Pin the initial language to English on both server and client so the
    // first client render matches the prerendered HTML. The browser language
    // is applied post-mount in _app.js via i18n.changeLanguage().
    lng: 'en',
    // Read the browser language directly from navigator on demand and never
    // cache it — otherwise the pinned `lng: 'en'` gets cached at init and
    // detector.detect() would keep returning 'en'.
    detection: {
      order: ['navigator'],
      caches: [],
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
