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
        // Pattern per @measured/calibrate-assets README: each maskable PNG
        // listed twice (any + maskable). apple-touch / favicon are <link>
        // tags, not manifest icons.
        icons: [
          {
            purpose: "any",
            sizes: "192x192",
            src: "/assets/favicons/maskable-icon-192.png",
            type: "image/png",
          },
          {
            purpose: "maskable",
            sizes: "192x192",
            src: "/assets/favicons/maskable-icon-192.png",
            type: "image/png",
          },
          {
            purpose: "any",
            sizes: "512x512",
            src: "/assets/favicons/maskable-icon-512.png",
            type: "image/png",
          },
          {
            purpose: "maskable",
            sizes: "512x512",
            src: "/assets/favicons/maskable-icon-512.png",
            type: "image/png",
          },
        ],
      },
      null,
      2,
    )}\n`;
  }
}
