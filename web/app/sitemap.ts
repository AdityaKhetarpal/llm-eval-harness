// sitemap.xml: every page of the site, so search engines can find them all
export const dynamic = "force-static";
import type { MetadataRoute } from "next";

const SITE = "https://evalgate-ak.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/gate",
    "/runs",
    "/judge",
    "/bot",
    "/playground",
    "/docs",
  ];
  return paths.map((path) => ({ url: `${SITE}${path === "/" ? "" : path}`, changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
