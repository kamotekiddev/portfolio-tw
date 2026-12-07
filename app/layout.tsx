import "./globals.css";
import type { Metadata, Viewport } from "next";
import { site, siteUrl } from "./lib/site";
import ThemeProvider from "./context/ThemeProvider";
import { Geist, Geist_Mono } from "next/font/google";
import { themeInitScript } from "./data/theme-schedule";

const geist = Geist({ subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({
   subsets: ["latin"],
   display: "swap",
   variable: "--font-mono",
});

export const metadata: Metadata = {
   metadataBase: new URL(siteUrl),
   title: site.title,
   description: site.description,
   applicationName: site.name,
   authors: [{ name: site.name, url: siteUrl }],
   creator: site.name,
   alternates: {
      types: { "application/rss+xml": [{ url: "/rss.xml", title: `Blog — ${site.name}` }] },
   },
   openGraph: {
      title: site.title,
      description: site.description,
      url: "/",
      siteName: site.name,
      locale: site.locale,
      type: "website",
      images: [
         {
            url: "/social-preview",
            width: 1200,
            height: 630,
            alt: "Joshua Dela Cruz. Software Engineer. System design. Full-stack development. AI exploration.",
         },
      ],
   },
   twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.description,
      images: ["/social-preview"],
   },
};

export const viewport: Viewport = {
   themeColor: site.themeColor,
};

export default function RootLayout({
   children,
}: {
   children: React.ReactNode;
}) {
   return (
      <html lang="en" className="dark" suppressHydrationWarning>
         <body className={`${geist.className} ${geistMono.variable}`}>
            {/* Resolves the theme mode and writes next-themes' "theme" key before
                its pre-paint script (rendered by ThemeProvider below) runs. */}
            <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
            <ThemeProvider
               defaultTheme="dark"
               attribute="class"
               enableSystem={false}
               disableTransitionOnChange
            >
               {children}
            </ThemeProvider>
         </body>
      </html>
   );
}
