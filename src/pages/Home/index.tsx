import { useEffect, useState } from "preact/hooks";
import preactLogo from "../../assets/preact.svg";
import "./style.css";
export interface contentInterface {
  id?: string;
  modelUuid?: string;
  modelName: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  fields: contentFieldsInterface;
}
export interface modelOption {
  entryName: string;
  uuid: string;
}

export interface contentFieldsInterface {
  [fieldName: string]: LocalizedField;
}
type LocalizedValue = string | number | boolean;

export interface LocalizedField {
  [locale: string]: LocalizedValue | undefined;
}

export function Home() {
  const MIDDLE_API = "/api/PersonalCMSV2";

  const getSpecificContentEntry = async (
    entryId: string,
  ): Promise<contentInterface | null> => {
    return fetch(`${MIDDLE_API}/entry/${entryId}`, {
      method: "GET",
    })
      .then((response) => response.json())
      .then((result) => {
        return result;
      });
  };
  const [entryGit, setEntryGit] = useState<contentInterface | null>(null);
  const [entryYt, setEntryYt] = useState<contentInterface | null>(null);
  const [entryGt, setEntryGt] = useState<contentInterface | null>(null);
  useEffect(() => {
    const fetchSpecificContent = async () => {
      const git =
        (await getSpecificContentEntry(
          "01a23d6b-c604-7e71-bdaf-58908a8ee752",
        )) || null;
      setEntryGit(git);
      const yt =
        (await getSpecificContentEntry(
          "01a23d69-c3c3-7fac-92ad-1c4e7d07131c",
        )) || null;
      setEntryYt(yt);
      const gt =
        (await getSpecificContentEntry(
          "01a23d6a-afa4-7a34-a15f-4cdc27b02240",
        )) || null;
      setEntryGt(gt);
    };
    fetchSpecificContent();
  }, []);
  return (
    <div class="home">
      <h1>Hello and welcome to my website</h1>
      <section>
        <Resource
          title={entryGit?.fields["title"].en_US?.toString()}
          description={entryGit?.fields["description"].en_US?.toString()}
          href={entryGit?.fields["herf"].en_US?.toString()}
        />
        <Resource
          title={entryGt?.fields["title"].en_US?.toString()}
          description={entryGt?.fields["description"].en_US?.toString()}
          href={entryGt?.fields["herf"].en_US?.toString()}
        />
        <Resource
          title={entryYt?.fields["title"].en_US?.toString()}
          description={entryYt?.fields["description"].en_US?.toString()}
          href={entryYt?.fields["herf"].en_US?.toString()}
        />
      </section>
    </div>
  );
}

function Resource(props) {
  return (
    <a href={props.href} target="_blank" class="resource">
      <h2>{props.title}</h2>
      <p>{props.description}</p>
    </a>
  );
}
