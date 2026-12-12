"use client";

import { CSSProperties } from "react";
import { useTranslations } from "@/context/translations/TranslationsContext";

/** What Ruma is after, said once and large: digital dollars made simple. */
export default function Simplicity() {
  const t = useTranslations("simplicity");

  return (
    <section aria-labelledby="simplicity-title" className="section">
      <div className="frame">
        <div className="statement">
          <h2 id="simplicity-title" data-reveal className="statement__title">
            {t("heading")}
          </h2>
          <p data-reveal style={{ "--i": 1 } as CSSProperties} className="lead statement__lead">
            {t("text")}
          </p>
        </div>
      </div>
    </section>
  );
}
