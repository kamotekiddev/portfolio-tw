import { contactLinks } from "@/data/social-links";

/** Production origin, e.g. https://www.kamote.dev (no trailing slash). */
export const siteUrl = (
   process.env.NEXT_PUBLIC_SITE_URL ||
   (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")
).replace(/\/$/, "");

export const absoluteUrl = (path = "/") => new URL(path, siteUrl).toString();

export const site = {
   name: "Joshua Dela Cruz",
   title: "Joshua Dela Cruz — Software Engineer",
   description:
      "Joshua Dela Cruz, software engineer in Metro Manila. Full-stack development with Next.js, .NET, Node.js, and PostgreSQL, plus AI exploration.",
   tagline: "System design. Full-stack development. AI exploration.",
   location: "Metro Manila, Philippines",
   locale: "en_PH",
   themeColor: "#141917",
   accent: "#64dba3",
};

const personId = absoluteUrl("/#person");
const websiteId = absoluteUrl("/#website");

export const personJsonLd = {
   "@type": "Person",
   "@id": personId,
   name: site.name,
   alternateName: "kamotekiddev",
   url: absoluteUrl("/"),
   image: absoluteUrl("/social-preview"),
   jobTitle: "Software Engineer",
   worksFor: { "@type": "Organization", name: "DXC Technology" },
   address: {
      "@type": "PostalAddress",
      addressLocality: "Metro Manila",
      addressCountry: "PH",
   },
   knowsAbout: [
      "Software engineering",
      "System design",
      "Full-stack development",
      "Microservices",
      "Next.js",
      "React",
      "React Native",
      ".NET",
      "ASP.NET Core",
      "Node.js",
      "PostgreSQL",
      "AI-assisted development",
   ],
   sameAs: Object.values(contactLinks),
};

export function homeJsonLd() {
   return {
      "@context": "https://schema.org",
      "@graph": [
         personJsonLd,
         {
            "@type": "WebSite",
            "@id": websiteId,
            url: absoluteUrl("/"),
            name: site.name,
            description: site.description,
            inLanguage: "en",
            publisher: { "@id": personId },
         },
         {
            "@type": "ProfilePage",
            url: absoluteUrl("/"),
            name: site.title,
            isPartOf: { "@id": websiteId },
            mainEntity: { "@id": personId },
         },
      ],
   };
}

export function blogJsonLd(posts: { title: string; slug: string; summary: string; publishedAt: string }[]) {
   return {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": absoluteUrl("/blog#blog"),
      url: absoluteUrl("/blog"),
      name: `Blog — ${site.name}`,
      inLanguage: "en",
      author: personJsonLd,
      blogPost: posts.map((post) => ({
         "@type": "BlogPosting",
         headline: post.title,
         description: post.summary,
         url: absoluteUrl(`/blog/${post.slug}`),
         datePublished: post.publishedAt,
      })),
   };
}

export function articleJsonLd(post: {
   title: string;
   slug: string;
   summary: string;
   publishedAt: string;
   topics?: string[];
   wordCount: number;
}) {
   const url = absoluteUrl(`/blog/${post.slug}`);
   return {
      "@context": "https://schema.org",
      "@graph": [
         {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: post.title,
            description: post.summary,
            url,
            mainEntityOfPage: url,
            image: absoluteUrl(`/social-preview/blog/${post.slug}`),
            datePublished: post.publishedAt,
            dateModified: post.publishedAt,
            inLanguage: "en",
            wordCount: post.wordCount,
            keywords: post.topics?.join(", "),
            author: personJsonLd,
            publisher: { "@id": personId },
            isPartOf: { "@id": absoluteUrl("/blog#blog") },
         },
         {
            "@type": "BreadcrumbList",
            itemListElement: [
               { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
               { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
               { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
         },
      ],
   };
}
