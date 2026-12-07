import { FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedPostBySlug, getPublishedPosts } from "@/data/blog";
import { getArticleSections } from "@/data/article-headings";
import { formatShortDate } from "@/data/format-date";
import ArticleContents from "../components/ArticleContents";
import ArticleBody from "../components/ArticleBody";
import ArticleSectionSpy from "../components/ArticleSectionSpy";
import PostNav from "../components/PostNav";
import { blogMetadata } from "../metadata";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/site";
import { readingMinutes, wordCount } from "@/data/reading-time";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
   return getPublishedPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
   params,
}: ArticlePageProps): Promise<Metadata> {
   const { slug } = await params;
   const post = getPublishedPostBySlug(slug);
   if (!post) notFound();

   return blogMetadata({
      // Same "— Joshua Dela Cruz" suffix as the home and blog index titles.
      title: `${post.title} — Joshua Dela Cruz`,
      description: post.summary,
      path: `/blog/${post.slug}`,
      publishedAt: post.publishedAt,
      topics: post.topics,
      image: `/social-preview/blog/${post.slug}`,
      imageAlt: `${post.title}, by Joshua Dela Cruz`,
   });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
   const { slug } = await params;
   const post = getPublishedPostBySlug(slug);
   if (!post) notFound();

   const headings = getArticleSections(post.body);
   const minutes = readingMinutes(post.body);

   // Posts are newest first: the previous (older) post follows this one in the list.
   const posts = getPublishedPosts();
   const index = posts.findIndex((entry) => entry.slug === post.slug);
   const previous = index >= 0 ? posts[index + 1] : undefined;
   const next = index > 0 ? posts[index - 1] : undefined;

   return (
      <main id="main-content" tabIndex={-1} className="blog-main content-width">
         <JsonLd data={articleJsonLd({ ...post, wordCount: wordCount(post.body) })} />
         <article className="blog-article">
            <Link className="blog-back-link" href="/blog">
               <FiArrowLeft aria-hidden="true" focusable="false" /> Back to blog
            </Link>
            <header className="blog-article-header">
               <p className="article-meta">
                  <time dateTime={post.publishedAt}>{formatShortDate(post.publishedAt)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{minutes} min read</span>
               </p>
               <h1>{post.title}</h1>
               <p className="blog-article-summary">{post.summary}</p>
               {post.topics && post.topics.length > 0 && (
                  <ul className="stack-list" aria-label="Topics">
                     {post.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                     ))}
                  </ul>
               )}
            </header>
            <div className="article-reading-layout">
               <ArticleContents headings={headings} />
               <div className="article-column">
                  <div className="article-panel glass-strong">
                     <ArticleBody body={post.body} />
                  </div>
               </div>
            </div>
         </article>
         <PostNav previous={previous} next={next} />
         {headings.length > 0 && <ArticleSectionSpy ids={headings.map(({ id }) => id)} />}
      </main>
   );
}
