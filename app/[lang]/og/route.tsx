/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOCALES } from "@/lib/seo";
import { getDictionary, hasLocale } from "../dictionaries";

export const dynamic = "force-static";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

const asset = (path: string) => readFile(join(process.cwd(), "public", path));

/** The card shown when a Ruma link is shared, in the page's language. */
export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return new Response("Not found", { status: 404 });

  const [{ hero }, heavy, book, rumi, logo] = await Promise.all([
    getDictionary(lang),
    asset("fonts/garet.heavy.ttf"),
    asset("fonts/garet.book.ttf"),
    asset("stickers/rumi.svg"),
    asset("logo-full-white.svg"),
  ]);
  const svg = (file: Buffer) => `data:image/svg+xml;base64,${file.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0057ff",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 700 }}>
          <img src={svg(logo)} alt="" height={64} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 56,
              fontFamily: "Heavy",
              fontSize: 58,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            <span>{hero.line_1}</span>
            <span>{hero.line_2}</span>
          </div>
          <div style={{ marginTop: 32, fontFamily: "Book", fontSize: 32, lineHeight: 1.4, color: "#e2ebff" }}>
            {hero.lead}
          </div>
        </div>
        <img src={svg(rumi)} alt="" width={329} height={410} />
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Heavy", data: heavy },
        { name: "Book", data: book },
      ],
    },
  );
}
