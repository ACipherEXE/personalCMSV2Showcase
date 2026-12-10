import { useEffect, useState } from "preact/hooks";
import "./style.css";
import { useTranslation } from "react-i18next";

export interface contentFieldsInterface {
  [fieldName: string]: LocalizedField;
}
type LocalizedValue = string | number | boolean;

export interface LocalizedField {
  [locale: string]: LocalizedValue | undefined;
}

export function Home() {
  const { t } = useTranslation("resourceContainerSample", {
    keyPrefix: "generic",
  });
  return (
    <div class="home">
      <h1>Hello and welcome to my website</h1>
      <section>
        <Resource
          title={t("generic1.title", "My GithubX")}
          description={t(
            "generic1.description",
            "A site you can see my worksX",
          )}
          href={t("generic1.href", "https://github.com/ACipherEXE")}
        />
        <Resource
          title={t("generic2.title", "Gran TurismoX")}
          description={t(
            "generic2.description",
            "A Game involving the many eras of cars and tracks around the worldX",
          )}
          href={t("generic2.href", "https://www.gran-turismo.com/")}
        />
        <Resource
          title={t("generic3.title", "YoutubeX")}
          description={t("generic3.description", "A video platformX")}
          href={t("generic3.href", "https://www.youtube.com/")}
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
