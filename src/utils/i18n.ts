import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// the translations (the next section moves them into files)
const resources = {
  en: {
    translation: {
      welcome: "Welcome to React and react-i18next",
      header: {
        nav: {
          welcome: "welcome to the joke",
          about: "About",
        },
      },
    },
    resourceContainer: {
      gitHub: {
        title: "samples",
        description: "This is a sample",
        href: "google.com",
      },
      granTurismo: {
        title: "sample",
        description: "This is a sample",
        href: "google.com",
      },
      youTube: {
        title: "sample",
        description: "This is a sample",
        href: "google.com",
      },
    },
  },
  fr: {
    translation: {
      welcome: "Bienvenue à React et react-i18next",
    },
  },
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    fallbackLng: "en",
    lng: "fr", // if you're using a language detector, do not define lng
    interpolation: {
      // React escapes what it renders; escape t() output yourself
      // before dangerouslySetInnerHTML
      escapeValue: false,
    },
  });

export default i18n;
