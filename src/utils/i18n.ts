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
/**
 * I need to figure out hows this works, I know it can do one deep in id loop up and replacement
 * Ill have to improve that add a new value to handle in the JSON and remove the camelcase function once that is done.
 * 1- Add new value that will be in the refrence structure as the field value - done
 * 2- remove camelcase logic - done
 * 3- Make it loop until no refrences are avalible - Done. Loop limited to 5
 * 4- Move all this logic to middleware in a C# form - In progress
 */
async function entryLookUp(id: string) {
  var translation = await getSpecificContentEntry(id);
  // We must avoid non stop loops this stops it
  var loopCounter = 0;
  if (!translation) {
    throw new Error("entry not found");
  }
  return await resolveEntries(translation, loopCounter);
}

type EntryRef = { id: string; fieldName: string };

interface ResolvedContainer {
  [key: string]: unknown;
}

type ResolvedEntries = Record<string, ResolvedContainer>;
async function resolveNestedEntries(
  refs: EntryRef[],
  loopCounter: number,
): Promise<ResolvedEntries> {
  try {
    return Object.fromEntries(
      await Promise.all(
        refs.map(async ({ id, fieldName }) => {
          const entry = await getSpecificContentEntry(id);
          if (!entry) {
            throw new Error(`Entry not found: ${id}`);
          }
          // Just in case throw the entry in the loop to check if there is refrences
          const resourceIdLookUp = await resolveEntries(entry, loopCounter);
          if (!resourceIdLookUp) {
            throw new Error(`resourceIdLookUp failed: ${id}`);
          }
          return [fieldName, resourceIdLookUp] as const;
        }),
      ),
    );
  } catch (error) {
    return {};
  }
}

async function resolveEntries(
  container: Record<string, unknown>,
  loopCounter: number,
) {
  loopCounter++;
  if (loopCounter > 5) {
    // Hard cut off
    return;
  }
  try {
    // GO FIND THE entry with its IDs
    return Object.fromEntries(
      await Promise.all(
        Object.entries(container).map(
          async ([key, value]) =>
            [
              key,
              Array.isArray(value)
                ? await resolveNestedEntries(value as EntryRef[], loopCounter)
                : value,
            ] as const,
        ),
      ),
    );
  } catch (error) {
    return {};
  }
}

// the translations (the next section moves them into files)
const resources = {
  en: {
    ...(await entryLookUp("01a25be8-08f9-71d5-9125-7fba6d7455e0")),
    resourceContainer: {
      ...(await getSpecificContentEntry(
        "01a23d6b-c604-7e71-bdaf-58908a8ee752",
      )),
      ...(await getSpecificContentEntry(
        "01a23d6a-afa4-7a34-a15f-4cdc27b02240",
      )),
      ...(await getSpecificContentEntry(
        "01a23d6b-c604-7e71-bdaf-58908a8ee752",
      )),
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
