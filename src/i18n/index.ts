import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import ta from './locales/ta.json';

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: { en: { translation: en }, ta: { translation: ta } },
    lng: 'en', fallbackLng: 'en', supportedLngs: ['en', 'ta'],
    interpolation: { escapeValue: false },
    returnNull: false,
  });
}

export default i18n;

