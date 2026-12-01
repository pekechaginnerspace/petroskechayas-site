import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { articles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = ["", "/psychotherapeia", "/neuropsychologiki-axiologisi", "/arthra", "/viografiko", "/plaisio-synedrion"];
  return [
    ...pages.map((path) => ({
      url: `${site.url}${path}`,
      lastModified,
      images: path === "" || path === "/viografiko" ? [`${site.url}/petros-kechayas.jpg`] : undefined,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...articles.map((a) => ({
      url: `${site.url}/arthra/${a.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
