import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/data/blog";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
   const posts = getPublishedPosts();
   const latest = posts[0]?.publishedAt;

   return [
      { url: absoluteUrl("/"), lastModified: latest, changeFrequency: "monthly", priority: 1 },
      { url: absoluteUrl("/blog"), lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
      ...posts.map((post) => ({
         url: absoluteUrl(`/blog/${post.slug}`),
         lastModified: post.publishedAt,
         changeFrequency: "yearly" as const,
         priority: 0.6,
      })),
   ];
}
