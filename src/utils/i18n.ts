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
//VIBED IDEA AREA
/**
 * I need to figure out hows this works, I know it can do one deep in id loop up and replacement
 * Ill have to improve that add a new value to handle in the JSON and remove the camelcase function once that is done.
 * 1- Add new value that will be in the refrence structure as the field value
 * 2- remove camelcase logic
 * 3- Make it loop until no refrences are avalible - I think I got it I have to test once more
 * 4- Move all this logic to middleware in a C# form
 *
 */
var translation = await getSpecificContentEntry(
  "01a25be8-08f9-71d5-9125-7fba6d7455e0",
);
if (!translation) {
  throw new Error("Translation entry not found");
}
type EntryRef = { id: string; entryName: string };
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

interface ResolvedContainer {
  [key: string]: unknown;
}

type ResolvedEntries = Record<string, ResolvedContainer>;

async function resolveEntries(refs: EntryRef[]): Promise<ResolvedEntries> {
  return Object.fromEntries(
    await Promise.all(
      refs.map(async ({ id, entryName }) => {
        const entry = await getSpecificContentEntry(id);
        if (!entry) {
          throw new Error(`Translation entry not found: ${id}`);
        }
        const resourceIdLookUp = await resolveContainer(entry);
        return [toCamelCase(entryName), resourceIdLookUp] as const;
      }),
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
//VIBED IDEA AREA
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
