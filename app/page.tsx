import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio";
import { content } from "@/data/content";
import { assetPath } from "@/lib/asset-path";

export const metadata: Metadata = {
  alternates: { canonical: assetPath("/") },
  openGraph: {
    title: content.meta.title,
    description: content.meta.description,
    locale: "nl_NL",
    type: "website",
    url: assetPath("/"),
  },
};

export default function Home() {
  // Tijdens de build controleren: geen kapotte downloadlink zonder PDF.
  const cvAvailable = existsSync(
    path.join(process.cwd(), "public", content.profile.cvPath),
  );
  return (
    <Portfolio
      cvAvailable={cvAvailable}
      timelineDate={new Date().toISOString().slice(0, 10)}
    />
  );
}
