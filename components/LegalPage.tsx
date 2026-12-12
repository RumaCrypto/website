"use client";

import { Fragment, ReactNode } from "react";
import Link from "next/link";
import { useTranslations } from "@/context/translations/TranslationsContext";
import { getLegal, LegalDoc } from "@/lib/legal";

/**
 * Turns the document's own references into links without changing its
 * words: "[Privacy Policy]", in any of its languages, points to the privacy
 * page and every email address becomes a mailto link.
 */
const PRIVACY_REF = /^\[(Política de Privacidad|Privacy Policy|Política de Privacidade)\]$/;

function linkify(text: string, lang: string): ReactNode {
  const parts = text.split(/(\[(?:Política de Privacidad|Privacy Policy|Política de Privacidade)\]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g);
  return parts.map((part, i) => {
    const ref = part.match(PRIVACY_REF);
    if (ref) {
      return (
        <Link key={i} href={`/${lang}/privacidad`} className="link">
          {ref[1]}
        </Link>
      );
    }
    if (/^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/.test(part)) {
      return (
        <a key={i} href={`mailto:${part}`} className="link">
          {part}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** One legal document as a readable column on a white sheet. */
export default function LegalPage({ doc, lang }: { doc: LegalDoc; lang: string }) {
  const t = useTranslations("legal");
  const content = getLegal(doc, lang);
  // Spanish is the original; the other languages say they are translations
  const translated = lang !== "es";

  return (
    <section aria-labelledby="legal-title" className="section legal-section">
      <div className="frame">
        <article className="legal">
          <Link href={`/${lang}`} className="link legal__back">
            ← {t("back")}
          </Link>
          <h1 id="legal-title" className="h2 legal__title">
            {content.title}
          </h1>
          {translated && (
            <p className="legal__note">
              {t("translated")}{" "}
              <Link href={`/es/${doc === "terms" ? "terminos" : "privacidad"}`} lang="es" className="link">
                {t("original")}
              </Link>
            </p>
          )}

          {content.blocks.map((block, i) => {
            switch (block.type) {
              case "h2":
                return (
                  <h2 key={i} className="legal__heading">
                    {block.text}
                  </h2>
                );
              case "h3":
                return (
                  <h3 key={i} className="legal__subheading">
                    {block.text}
                  </h3>
                );
              case "p":
                return (
                  <p key={i} className="legal__p">
                    {linkify(block.text, lang)}
                  </p>
                );
              case "ul":
                return (
                  <ul key={i} className="legal__list">
                    {block.items.map((item) => (
                      <li key={item}>{linkify(item, lang)}</li>
                    ))}
                  </ul>
                );
              case "table":
                return (
                  <div key={i} className="legal__table-wrap">
                    <table className="legal__table">
                      <thead>
                        <tr>
                          {block.head.map((cell) => (
                            <th key={cell} scope="col">
                              {cell}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row) => (
                          <tr key={row.join("|")}>
                            {row.map((cell, c) => (
                              <td key={c}>{linkify(cell, lang)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
            }
          })}
        </article>
      </div>
    </section>
  );
}
