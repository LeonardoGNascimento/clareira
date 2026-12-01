import type { MetadataRoute } from "next";
import { abs, siteUrl } from "./site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(siteUrl ? { sitemap: abs("/sitemap.xml")!, host: siteUrl.origin } : {}),
  };
}
