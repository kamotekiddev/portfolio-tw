import Link from "next/link";
import type { BlogPostSummary } from "@/types/blog";

type PostLink = Pick<BlogPostSummary, "slug" | "title">;

/** Links after a post: the older and newer neighbours, and the full list. */
export default function PostNav({ previous, next }: { previous?: PostLink; next?: PostLink }) {
   return (
      <nav className="post-nav" aria-label="More posts">
         {previous && (
            <Link className="post-nav-card glass" href={`/blog/${previous.slug}`}>
               <span>← Previous post</span>
               <strong>{previous.title}</strong>
            </Link>
         )}
         {next && (
            <Link className="post-nav-card glass" href={`/blog/${next.slug}`}>
               <span>Next post →</span>
               <strong>{next.title}</strong>
            </Link>
         )}
         <Link className="post-nav-card post-nav-all glass" href="/blog">
            <span>Blog</span>
            <strong>All posts →</strong>
         </Link>
      </nav>
   );
}
