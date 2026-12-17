import en from '../src/i18n/locales/en.json';
import ta from '../src/i18n/locales/ta.json';
import { validateTranslations } from '../src/utils/translationValidator';
const errors = validateTranslations(en, ta);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; } else { const count = Object.keys(en).length; console.log(`Translations valid: ${count} namespaces in English and Tamil.`); }

