"use client";

import { CSSProperties } from "react";
import { useTranslations } from "@/context/translations/TranslationsContext";

interface Item {
  q: string;
  a: string;
}

/**
 * What "Beta" means, as questions people actually ask: is it finished,
 * does Ruma hold my money, is it a bank, are there returns. Native
 * <details> so it works without scripts; one open at a time.
 */
export default function BetaFaq() {
  const t = useTranslations("beta_faq");
  const items = t("items") as Item[];

  return (
    <section id="beta" aria-labelledby="beta-title" className="section">
      <div className="frame faq">
        <div className="faq__intro">
          <span data-reveal className="badge">
            {t("badge")}
          </span>
          <h2 id="beta-title" data-reveal style={{ "--i": 1 } as CSSProperties} className="h2 h2--xl">
            {t("heading")}
          </h2>
          <p data-reveal style={{ "--i": 2 } as CSSProperties} className="lead">
            {t("text")}
          </p>
          <p data-reveal style={{ "--i": 3 } as CSSProperties} className="faq__feedback">
            {t("feedback")}{" "}
            <a href="https://t.me/danielarroyoeth" className="link">
              {t("feedback_cta")}
            </a>
          </p>
        </div>

        <div data-reveal style={{ "--i": 2 } as CSSProperties} className="faq__list">
          {items.map((item, i) => (
            <details key={item.q} name="beta-faq" open={i === 0} className="faq__item">
              <summary className="faq__q">
                <span>{item.q}</span>
                <span aria-hidden="true" className="faq__icon" />
              </summary>
              <p className="faq__a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
