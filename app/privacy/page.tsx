import type { Metadata } from "next";
import { PrivacyPage } from "@/components/privacy-page";
import { privacyMetadata } from "@/data/privacy";
import { assetPath } from "@/lib/asset-path";
import "./privacy.css";

export const metadata: Metadata = {
  ...privacyMetadata.nl,
  alternates: { canonical: assetPath("/privacy/") },
  openGraph: {
    ...privacyMetadata.nl,
    url: assetPath("/privacy/"),
    locale: "nl_NL",
    type: "website",
  },
};

export default function Privacy() {
  return <PrivacyPage />;
}
