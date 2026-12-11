import termsEs from "@/lib/legal-docs/terms.es.json";
import termsEn from "@/lib/legal-docs/terms.en.json";
import termsPt from "@/lib/legal-docs/terms.pt.json";
import privacyEs from "@/lib/legal-docs/privacy.es.json";
import privacyEn from "@/lib/legal-docs/privacy.en.json";
import privacyPt from "@/lib/legal-docs/privacy.pt.json";

/**
 * The legal documents. Spanish is the original, extracted word for word
 * from the .docx files (kept out of git); English and Portuguese are
 * translations of it, block for block, with the same clause numbers.
 */

export type LegalDoc = "terms" | "privacy";
export type LegalLang = "es" | "en" | "pt";

export type LegalBlock =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export interface LegalDocument {
  title: string;
  blocks: LegalBlock[];
}

const LEGAL: Record<LegalDoc, Record<LegalLang, LegalDocument>> = {
  terms: { es: termsEs as LegalDocument, en: termsEn as LegalDocument, pt: termsPt as LegalDocument },
  privacy: { es: privacyEs as LegalDocument, en: privacyEn as LegalDocument, pt: privacyPt as LegalDocument },
};

/** The document in the page's language, falling back to the Spanish original. */
export function getLegal(doc: LegalDoc, lang: string): LegalDocument {
  return LEGAL[doc][(lang in LEGAL[doc] ? lang : "es") as LegalLang];
}
