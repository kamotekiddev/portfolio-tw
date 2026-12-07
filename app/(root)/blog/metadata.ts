import type { Metadata } from "next";
import { absoluteUrl, site } from "@/lib/site";

export function blogMetadata({
   title,
   description,
   path,
   publishedAt,
   topics,
   image = "/social-preview",
   imageAlt,
}: {
   title: string;
   description: string;
   path: string;
   publishedAt?: string;
   topics?: string[];
   /** Path of the 1200×630 preview image. */
   image?: string;
   imageAlt?: string;
}): Metadata {
   const canonical = absoluteUrl(path);
   const imageUrl = absoluteUrl(image);

   return {
      title,
      description,
      ...(topics?.length ? { keywords: topics } : {}),
      alternates: { canonical },
      openGraph: {
         title,
         description,
         url: canonical,
         siteName: site.name,
         locale: site.locale,
         ...(publishedAt
            ? {
                 type: "article" as const,
                 publishedTime: publishedAt,
                 modifiedTime: publishedAt,
                 authors: [absoluteUrl("/")],
                 tags: topics,
              }
            : { type: "website" as const }),
         images: [{ url: imageUrl, width: 1200, height: 630, alt: imageAlt ?? title }],
      },
      twitter: {
         card: "summary_large_image",
         title,
         description,
         images: [imageUrl],
      },
   };
}
