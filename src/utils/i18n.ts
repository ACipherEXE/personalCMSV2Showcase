import i18n from "i18next";
import { initReactI18next } from "react-i18next";
export interface contentFieldsInterface {
  [fieldName: string]: LocalizedField;
}
type LocalizedValue = string | number | boolean;

export interface LocalizedField {
  [locale: string]: LocalizedValue | undefined;
}
const MIDDLE_API = "/api/PersonalCMSV2";
const getSpecificContentEntry = async (
  entryId: string,
): Promise<contentFieldsInterface | null> => {
  try {
    return fetch(`${MIDDLE_API}/entry/${entryId}/en-US`, {
      method: "GET",
    })
      .then((response) => response.json())
      .then((result) => {
        return result;
      });
  } catch (error) {
    console.error("BOOP");
    return null;
  }
};
// the translations (the next section moves them into files)
const resources = {
  en: {
    translation: {
      welcome: "Welcome to React and react-i18next",
      header: {
        nav: {
          welcome: "Welcome",
          about: "About",
        },
      },
    },
    resourceContainer: {
      gitHub: await getSpecificContentEntry(
        "01a23d6b-c604-7e71-bdaf-58908a8ee752",
      ),
      granTurismo: await getSpecificContentEntry(
        "01a23d6a-afa4-7a34-a15f-4cdc27b02240",
      ),
      youTube: await getSpecificContentEntry(
        "01a23d6b-c604-7e71-bdaf-58908a8ee752",
      ),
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
