import i18n from "i18next";
import { initReactI18next, Translation } from "react-i18next";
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
const getSpecificContentEntryImprovement = async (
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
var translation = await getSpecificContentEntry(
  "01a25249-57d4-7d9e-a0a9-aeaf713e8538",
);
if (!translation) {
  throw new Error("Translation entry not found");
}
type EntryRef = { id: string; entryName: string };

// "Test Entryssss" -> "testEntryssss", "Siemens-518282" -> "siemens518282"
const toCamelCase = (name: string) =>
  name
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((word, i) =>
      i === 0
        ? word[0].toLowerCase() + word.slice(1)
        : word[0].toUpperCase() + word.slice(1),
    )
    .join("");

async function resolveEntries(refs: EntryRef[]) {
  return Object.fromEntries(
    await Promise.all(
      refs.map(
        async ({ id, entryName }) =>
          [toCamelCase(entryName), await getSpecificContentEntry(id)] as const,
      ),
    ),
  );
}

async function resolveContainer(container: Record<string, unknown>) {
  return Object.fromEntries(
    await Promise.all(
      Object.entries(container).map(
        async ([key, value]) =>
          [
            key,
            Array.isArray(value)
              ? await resolveEntries(value as EntryRef[])
              : value,
          ] as const,
      ),
    ),
  );
}
const resourceContainerSample = await resolveContainer(translation);
// the translations (the next section moves them into files)
const resources = {
  en: {
    translation: resourceContainerSample,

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

// containerJson is the object you pasted
// const resourceContainer = await resolveContainer(
//   await getSpecificContentEntry("01a25249-57d4-7d9e-a0a9-aeaf713e8538"),
// );
console.log("resources", resources);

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
