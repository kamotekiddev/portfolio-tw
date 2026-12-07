import { getPublishedPosts } from "@/data/blog";
import { absoluteUrl, site } from "@/lib/site";

export const dynamic = "force-static";

const escape = (value: string) =>
   value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");

const rfc822 = (date: string) => new Date(`${date}T00:00:00+08:00`).toUTCString();

export function GET() {
   const posts = getPublishedPosts();
   const items = posts
      .map((post) => {
         const url = absoluteUrl(`/blog/${post.slug}`);
         return `    <item>
      <title>${escape(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(post.summary)}</description>
      <pubDate>${rfc822(post.publishedAt)}</pubDate>
${(post.topics ?? []).map((topic) => `      <category>${escape(topic)}</category>`).join("\n")}
    </item>`;
      })
      .join("\n");

   const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`Blog — ${site.name}`)}</title>
    <link>${absoluteUrl("/blog")}</link>
    <description>Notes on learning, building projects, and working through engineering problems by Joshua Dela Cruz.</description>
    <language>en</language>
    <atom:link href="${absoluteUrl("/rss.xml")}" rel="self" type="application/rss+xml" />
${posts[0] ? `    <lastBuildDate>${rfc822(posts[0].publishedAt)}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;

   return new Response(xml, {
      headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
   });
}
