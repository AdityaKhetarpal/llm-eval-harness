// Web app manifest: name, colours and icon used when the site is saved to a phone's home screen
export const dynamic = "force-static";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Evalgate",
    short_name: "Evalgate",
    description: "Open-source LLM eval harness: test an AI app on a fixed question set, block regressions in CI, and check that your AI judge agrees with humans.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#14171c",
    icons: [{"src": "/icon.svg", "sizes": "any", "type": "image/svg+xml"}, {"src": "/apple-icon.png", "sizes": "180x180", "type": "image/png"}],
  };
}
