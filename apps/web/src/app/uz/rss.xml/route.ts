import { siteConfig } from "@/content/site";
import { articles } from "@/content/writing";
import { pick } from "@/content/types";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const items = articles
    .map((article) => {
      const title = pick(article.title, "uz");
      const excerpt = pick(article.excerpt, "uz");
      const link = `${siteConfig.url}/uz/writing/${article.slug}`;
      return `
    <item>
      <title>${escapeXml(title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${new Date(article.date).toUTCString()}</pubDate>
      <description>${escapeXml(excerpt)}</description>
      <author>${escapeXml(siteConfig.email)} (${escapeXml(siteConfig.name)})</author>
    </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)} — Maqolalar</title>
    <link>${siteConfig.url}/uz</link>
    <description>${escapeXml("Shamshodbek Maxammadjonovning maqolalari va fikrlari.")}</description>
    <language>uz</language>
    <atom:link href="${siteConfig.url}/uz/rss.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
