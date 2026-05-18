import type { SiteData } from "./_data/site";

interface ManifestData {
  site: SiteData;
}

// theme_color is the brand primary (splash / OS chrome); background_color
// is the page canvas (matches the <meta name="theme-color"> in base). Both
// are static — a manifest can't reference CSS tokens.
export default class Manifest {
  data() {
    return {
      eleventyExcludeFromCollections: true,
      permalink: "/manifest.webmanifest",
    };
  }

  render(data: ManifestData): string {
    return `${JSON.stringify(
      {
        name: data.site.title,
        short_name: "Calibrate",
        description: data.site.description,
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#f9fafb",
        theme_color: "#0158ad",
        icons: [
          {
            src: "/assets/favicons/favicon.svg",
            type: "image/svg+xml",
            sizes: "any",
          },
          {
            src: "/assets/favicons/maskable-icon-192.png",
            type: "image/png",
            sizes: "192x192",
            purpose: "maskable",
          },
          {
            src: "/assets/favicons/maskable-icon-512.png",
            type: "image/png",
            sizes: "512x512",
            purpose: "maskable",
          },
          {
            src: "/assets/favicons/apple-touch-icon.png",
            type: "image/png",
            sizes: "180x180",
          },
        ],
      },
      null,
      2,
    )}\n`;
  }
}
