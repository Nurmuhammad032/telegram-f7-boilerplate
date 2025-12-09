import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import uz from "./app/locales/uz.json";
import ru from "./app/locales/ru.json";
import en from "./app/locales/en.json";

// the translations
// (tip move them in a JSON file and import them,
// or even better, manage them separated from your code: https://react.i18next.com/guides/multiple-translation-files)
const resources = {
  ru: {
    translation: ru,
  },
  uz: {
    translation: uz,
  },
  en: {
    translation: en,
  },
} as const;

export type Resources = (typeof resources)["uz"];

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: localStorage.getItem("language") || "uz", // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
    // you can use the i18n.changeLanguage function to change the language manually: https://www.i18next.com/overview/api#changelanguage
    // if you're using a language detector, do not define the lng option

    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
