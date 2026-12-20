import type { MetadataRoute } from "next";
import { assetPath } from "@/lib/asset-path";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacy/"].map((path) => ({
    url: `https://www.mattyjutte.nl${assetPath(path)}`,
  }));
}
