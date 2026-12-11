import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/work/gi-bud", "/resume"].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
