import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { getPublishedPosts } from "@/data/blog";
import { formatShortDate } from "@/data/format-date";

/** The three latest published posts; nothing renders while the blog is empty. */
export default function BlogSection() {
   const posts = getPublishedPosts().slice(0, 3);
   if (posts.length === 0) return null;

   return (
      <section
         id="blog"
         className="blog-teaser content-width"
         aria-labelledby="blog-teaser-heading"
      >
         <div className="section-head">
            <div>
               <p className="kicker kicker-accent">04 — Blog</p>
               <h2 id="blog-teaser-heading">Notes from the work</h2>
            </div>
            <Link className="text-link" href="/blog">
               All posts <FiArrowRight aria-hidden="true" focusable="false" />
            </Link>
         </div>
         <ul className="post-cards">
            {posts.map((post) => (
               <li className="post-card glass" key={post.slug}>
                  <time dateTime={post.publishedAt}>
                     {formatShortDate(post.publishedAt)}
                  </time>
                  <h3>
                     <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.summary}</p>
               </li>
            ))}
         </ul>
      </section>
   );
}
