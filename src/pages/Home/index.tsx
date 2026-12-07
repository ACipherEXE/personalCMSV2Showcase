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
  const { t } = useTranslation("translation", { keyPrefix: "resource" });
  return (
    <div class="home">
      <h1>Hello and welcome to my website</h1>
      <section>
        <Resource
          title={t("github.title", "My GithubX")}
          description={t("github.description", "A site you can see my worksX")}
          href={t("github.href", "https://github.com/ACipherEXE")}
        />
        <Resource
          title={t("granTurismo.title", "Gran TurismoX")}
          description={t(
            "granTurismo.description",
            "A Game involving the many eras of cars and tracks around the worldX",
          )}
          href={t("granTurismo.href", "https://www.gran-turismo.com/")}
        />
        <Resource
          title={t("youtube.title", "YoutubeX")}
          description={t("youtube.description", "A video platformX")}
          href={t("youtube.href", "https://www.youtube.com/")}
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
