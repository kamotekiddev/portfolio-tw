"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import type { BlogPostSummary } from "@/types/blog";
import { formatShortDate } from "@/data/format-date";

const ALL = "All";
/** Topic buttons shown besides All: the most used topics, most posts first. */
const TOPIC_LIMIT = 6;

/**
 * Blog index (specs/009-sky-redesign): topic filter, the latest post as a feature card, and
 * the rest grouped by year. Without JavaScript every post is listed and the filter is inert.
 */
export default function BlogIndex({ posts }: { posts: BlogPostSummary[] }) {
   const [topic, setTopic] = useState(ALL);

   const topics = useMemo(() => {
      const counts = new Map<string, number>();
      posts.forEach((post) =>
         post.topics?.forEach((name) => counts.set(name, (counts.get(name) ?? 0) + 1))
      );
      const ranked = Array.from(counts.entries())
         .filter(([, count]) => count > 1)
         .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
         .slice(0, TOPIC_LIMIT)
         .map(([name]) => name);
      return [ALL, ...ranked];
   }, [posts]);

   const showAll = topic === ALL;
   const featured = showAll ? posts[0] : undefined;
   const listed = showAll
      ? posts.slice(1)
      : posts.filter((post) => post.topics?.includes(topic));
   const years = Array.from(new Set(listed.map((post) => post.publishedAt.slice(0, 4))));

   return (
      <div className="blog-index">
         {topics.length > 1 && (
            <div className="topic-filter" role="group" aria-label="Filter posts by topic">
               {topics.map((name) => (
                  <button
                     key={name}
                     type="button"
                     aria-pressed={name === topic}
                     onClick={() => setTopic(name)}
                  >
                     {name}
                  </button>
               ))}
            </div>
         )}

         {featured && (
            <article className="featured-post glass-strong" aria-labelledby="featured-post-title">
               <div className="featured-post-copy">
                  <p className="featured-post-meta">
                     <span className="chip chip-solid">Latest</span>
                     <time dateTime={featured.publishedAt}>
                        {formatShortDate(featured.publishedAt)}
                     </time>
                  </p>
                  <h2 id="featured-post-title">
                     <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
                  </h2>
                  <p>{featured.summary}</p>
               </div>
               <div className="featured-post-side">
                  {featured.topics && featured.topics.length > 0 && (
                     <ul className="stack-list" aria-label="Topics">
                        {featured.topics.map((name) => (
                           <li key={name}>{name}</li>
                        ))}
                     </ul>
                  )}
                  <span className="btn btn-ghost" aria-hidden="true">
                     Read post <FiArrowRight focusable="false" />
                  </span>
               </div>
            </article>
         )}

         {listed.length === 0 ? (
            <p className="blog-filter-empty">No posts on this topic yet.</p>
         ) : (
            years.map((year) => (
               <section className="post-year" key={year} aria-labelledby={`posts-${year}`}>
                  <h2 id={`posts-${year}`}>{year}</h2>
                  <ol className="post-list glass">
                     {listed
                        .filter((post) => post.publishedAt.startsWith(year))
                        .map((post) => (
                           <li className="post-row" key={post.slug}>
                              <time dateTime={post.publishedAt}>
                                 {formatShortDate(post.publishedAt)}
                              </time>
                              <div>
                                 <h3>
                                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                 </h3>
                                 <p>{post.summary}</p>
                                 {post.topics && post.topics.length > 0 && (
                                    <p className="post-topics">
                                       <span className="sr-only">Topics: </span>
                                       {post.topics.join(" · ")}
                                    </p>
                                 )}
                              </div>
                           </li>
                        ))}
                  </ol>
               </section>
            ))
         )}
      </div>
   );
}
