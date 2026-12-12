import type { APIRoute } from "astro";
import { changelogEntries, changelogEntryId } from "@/data/changelog";

const site = "https://www.retainr.io";
const escapeXml = (value: string) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

export const GET: APIRoute = () => {
  const items = changelogEntries.map((entry) => {
    const url = `${site}/changelog/#${changelogEntryId(entry)}`;
    const description = [entry.summary, ...entry.details].join(" ");
    return `    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${entry.date}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(description)}</description>
    </item>`;
  }).join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Retainr changelog</title>
    <link>${site}/changelog/</link>
    <description>Verified Retainr product, website, mobile, reliability, and accessibility updates.</description>
    <language>en</language>
${items}
  </channel>
</rss>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
