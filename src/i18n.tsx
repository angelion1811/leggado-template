import i18n from "i18next";
import detector from "i18next-browser-languagedetector";
import backend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";
import es from '../public/locales/es/translation.json';
import en from '../public/locales/en/translation.json';
const fallbackLng = ['en', 'es']
const availableLanguages = ['en', 'es']
i18n
  .use(detector)
  .use(backend)
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    fallbackLng,// use en if detected lng is not available
    saveMissing: true 
    // send not translated keys to endpoint
    
  });

export default i18n;