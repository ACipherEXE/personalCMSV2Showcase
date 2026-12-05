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
  const { t } = useTranslation("resourceContainer");

  return (
    <div class="home">
      <h1>Hello and welcome to my website</h1>
      <h1>{t("welcome", "Welcome to React and react-i18next2")}</h1>
      <section>
        <Resource
          title={t("gitHub.title", "My Github")}
          description={t("gitHub.description", "My Github")}
          href={t("gitHub.href", "My Github")}
        />
        <Resource
          title={t("granTurismo.title", "My Github")}
          description={t("granTurismo.description", "My Github")}
          href={t("granTurismo.href", "My Github")}
        />
        <Resource
          title={t("youTube.title", "My Github")}
          description={t("youTube.description", "My Github")}
          href={t("youTube.href", "My Github")}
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
