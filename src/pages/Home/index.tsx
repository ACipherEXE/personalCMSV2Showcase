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
      <section>
        <Resource
          title={t("gitHub.title", "My Github")}
          description={t("gitHub.description", "A site you can see my works")}
          href={t("gitHub.href", "https://github.com/ACipherEXE")}
        />
        <Resource
          title={t("granTurismo.title", "Gran Turismo")}
          description={t(
            "granTurismo.description",
            "A Game involving the many eras of cars and tracks around the world",
          )}
          href={t("granTurismo.href", "https://www.gran-turismo.com/")}
        />
        <Resource
          title={t("youTube.title", "Youtube")}
          description={t("youTube.description", "A video platform")}
          href={t("youTube.href", "https://www.youtube.com/")}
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
