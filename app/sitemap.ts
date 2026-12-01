import type { MetadataRoute } from "next";
import { abs } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = abs("/");
  if (!home) return [];
  return [{ url: home, changeFrequency: "monthly", priority: 1 }];
}
