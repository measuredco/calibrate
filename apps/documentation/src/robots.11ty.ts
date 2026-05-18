import type { SiteData } from "./_data/site";

interface RobotsData {
  site: SiteData;
}

export default class Robots {
  data() {
    return {
      eleventyExcludeFromCollections: true,
      permalink: "/robots.txt",
    };
  }

  render(data: RobotsData): string {
    return `User-agent: *
Allow: /

Sitemap: ${data.site.url}/sitemap.xml
`;
  }
}
