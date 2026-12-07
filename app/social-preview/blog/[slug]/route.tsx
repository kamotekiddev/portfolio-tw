import { getPublishedPostBySlug, getPublishedPosts } from "@/data/blog";
import { readingMinutes } from "@/data/reading-time";
import { renderPostImage } from "../../og";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
   return getPublishedPosts().map(({ slug }) => ({ slug }));
}

export async function GET(
   _request: Request,
   { params }: { params: Promise<{ slug: string }> }
) {
   const { slug } = await params;
   const post = getPublishedPostBySlug(slug);
   if (!post) return new Response("Not found", { status: 404 });

   return renderPostImage({
      title: post.title,
      publishedAt: post.publishedAt,
      minutes: readingMinutes(post.body),
      topics: post.topics,
   });
}
