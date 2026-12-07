import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";
import { getPublishedPosts } from "@/data/blog";
import BlogIndex from "./components/BlogIndex";
import { blogMetadata } from "./metadata";
import JsonLd from "@/components/JsonLd";
import { blogJsonLd } from "@/lib/site";

export const metadata = blogMetadata({
   title: "Blog — Joshua Dela Cruz",
   description:
      "Notes on learning, building projects, and working through engineering problems by Joshua Dela Cruz.",
   path: "/blog",
});

export default function BlogPage() {
   const posts = getPublishedPosts();

   return (
      <main id="main-content" tabIndex={-1} className="blog-main content-width">
         <JsonLd data={blogJsonLd(posts)} />
         <header className="blog-intro">
            <div>
               <p className="kicker kicker-accent">
                  Blog · {posts.length} {posts.length === 1 ? "post" : "posts"}
               </p>
               <h1>Notes from the work</h1>
            </div>
            <p>
               What I’m learning, how I build my projects, and the problems I work
               through along the way.
            </p>
         </header>
         {posts.length > 0 ? (
            <BlogIndex
               posts={posts.map(({ title, slug, summary, publishedAt, topics }) => ({
                  title,
                  slug,
                  summary,
                  publishedAt,
                  topics,
               }))}
            />
         ) : (
            <section className="blog-empty glass" aria-labelledby="empty-blog-title">
               <h2 id="empty-blog-title">No published entries yet.</h2>
               <p>This is where I’ll share my writing as it’s ready.</p>
               <Link className="text-link" href="/">
                  Back to portfolio <FiArrowUpRight aria-hidden="true" focusable="false" />
               </Link>
            </section>
         )}
      </main>
   );
}
