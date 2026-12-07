import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const colors = {
   ground: "#0b1310",
   ink: "#edf1e9",
   muted: "#a9b8ad",
   accent: "#64dba3",
   line: "rgba(170, 220, 190, 0.22)",
   chip: "rgba(100, 219, 163, 0.10)",
};

const assets = path.join(process.cwd(), "app", "assets");

async function loadFonts() {
   const [regular, medium, bold] = await Promise.all(
      ["Inter-Regular.otf", "Inter-Medium.otf", "InterDisplay-Bold.otf"].map((file) =>
         readFile(path.join(assets, "fonts", file))
      )
   );
   return [
      { name: "Inter", data: regular, weight: 400 as const, style: "normal" as const },
      { name: "Inter", data: medium, weight: 500 as const, style: "normal" as const },
      { name: "Inter", data: bold, weight: 700 as const, style: "normal" as const },
   ];
}

async function loadProfilePhoto() {
   const photo = await readFile(path.join(assets, "profile.jpeg"));
   return `data:image/jpeg;base64,${photo.toString("base64")}`;
}

/** Deterministic star field so every build renders the same image. */
function stars(count: number, seed: number) {
   let s = seed;
   const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
   return Array.from({ length: count }, (_, i) => {
      const size = rand() < 0.12 ? 3 : rand() < 0.5 ? 2 : 1.5;
      return (
         <div
            key={i}
            style={{
               position: "absolute",
               left: Math.round(rand() * ogSize.width),
               top: Math.round(rand() * ogSize.height),
               width: size,
               height: size,
               borderRadius: 999,
               background: rand() < 0.3 ? colors.accent : "#ffffff",
               opacity: 0.25 + rand() * 0.55,
            }}
         />
      );
   });
}

/** Dark green "galaxy" backdrop shared by every preview image. */
function Backdrop() {
   return (
      <div
         style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: ogSize.width,
            height: ogSize.height,
            display: "flex",
            overflow: "hidden",
         }}
      >
         <div
            style={{
               position: "absolute",
               top: -320,
               right: -260,
               width: 900,
               height: 900,
               borderRadius: 999,
               backgroundImage:
                  "radial-gradient(circle, rgba(100, 219, 163, 0.28) 0%, rgba(100, 219, 163, 0.08) 40%, rgba(100, 219, 163, 0) 70%)",
            }}
         />
         <div
            style={{
               position: "absolute",
               bottom: -420,
               left: -300,
               width: 900,
               height: 900,
               borderRadius: 999,
               backgroundImage:
                  "radial-gradient(circle, rgba(42, 140, 98, 0.32) 0%, rgba(42, 140, 98, 0.08) 45%, rgba(42, 140, 98, 0) 70%)",
            }}
         />
         {stars(90, 7)}
         <div
            style={{
               position: "absolute",
               left: 0,
               bottom: 0,
               width: ogSize.width,
               height: 6,
               backgroundImage: `linear-gradient(90deg, ${colors.accent} 0%, #2a8c62 60%, rgba(42, 140, 98, 0) 100%)`,
            }}
         />
      </div>
   );
}

function Mark({ size = 52 }: { size?: number }) {
   return (
      <div
         style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: size,
            height: size,
            borderRadius: 14,
            border: `2px solid ${colors.accent}`,
            color: colors.accent,
            fontSize: size * 0.4,
            fontWeight: 700,
            letterSpacing: "-1px",
         }}
      >
         JD
      </div>
   );
}

function Chip({ children }: { children: string }) {
   return (
      <div
         style={{
            display: "flex",
            padding: "8px 18px",
            borderRadius: 999,
            border: `1px solid ${colors.line}`,
            background: colors.chip,
            color: "#c8f5df",
            fontSize: 22,
            fontWeight: 500,
         }}
      >
         {children}
      </div>
   );
}

/** Site-wide preview: name, role, photo, and stack. */
export async function renderHomeImage() {
   const [fonts, photo] = await Promise.all([loadFonts(), loadProfilePhoto()]);

   return new ImageResponse(
      (
         <div
            style={{
               position: "relative",
               width: "100%",
               height: "100%",
               display: "flex",
               flexDirection: "column",
               justifyContent: "space-between",
               padding: "56px 72px 62px",
               background: colors.ground,
               color: colors.ink,
               fontFamily: "Inter",
            }}
         >
            <Backdrop />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
               <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <Mark />
                  <span style={{ fontSize: 28, fontWeight: 500 }}>Joshua Dela Cruz</span>
               </div>
               <span style={{ fontSize: 26, fontWeight: 500, color: colors.accent }}>kamote.dev</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
               <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
                  <div
                     style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        fontSize: 22,
                        fontWeight: 500,
                        color: colors.accent,
                        marginBottom: 18,
                     }}
                  >
                     <div style={{ width: 12, height: 12, borderRadius: 999, background: colors.accent }} />
                     Open to software engineering roles
                  </div>
                  <div
                     style={{
                        display: "flex",
                        flexDirection: "column",
                        fontSize: 104,
                        fontWeight: 700,
                        lineHeight: 0.98,
                        letterSpacing: "-4px",
                     }}
                  >
                     <span>Software</span>
                     <span>Engineer</span>
                  </div>
                  <span style={{ marginTop: 24, fontSize: 32, color: colors.muted }}>
                     I design systems and build apps.
                  </span>
               </div>
               <div
                  style={{
                     display: "flex",
                     padding: 8,
                     borderRadius: 999,
                     backgroundImage: `linear-gradient(140deg, ${colors.accent} 0%, rgba(42, 140, 98, 0.2) 100%)`,
                  }}
               >
                  {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                  <img
                     src={photo}
                     width={270}
                     height={270}
                     style={{ borderRadius: 999, objectFit: "cover", border: `6px solid ${colors.ground}` }}
                  />
               </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
               <div style={{ display: "flex", gap: 12 }}>
                  {["Next.js", ".NET", "Node.js", "PostgreSQL", "React Native"].map((tech) => (
                     <Chip key={tech}>{tech}</Chip>
                  ))}
               </div>
               <span style={{ fontSize: 22, color: colors.muted }}>Metro Manila, PH</span>
            </div>
         </div>
      ),
      { ...ogSize, fonts }
   );
}

/** Per-post preview: post title, date, reading time, and topics. */
export async function renderPostImage(post: {
   title: string;
   publishedAt: string;
   minutes: number;
   topics?: string[];
}) {
   const [fonts, photo] = await Promise.all([loadFonts(), loadProfilePhoto()]);
   const date = new Date(`${post.publishedAt}T00:00:00Z`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
   });
   const length = post.title.length;
   const titleSize = length > 70 ? 58 : length > 50 ? 66 : length > 32 ? 76 : 88;

   return new ImageResponse(
      (
         <div
            style={{
               position: "relative",
               width: "100%",
               height: "100%",
               display: "flex",
               flexDirection: "column",
               justifyContent: "space-between",
               padding: "56px 72px 62px",
               background: colors.ground,
               color: colors.ink,
               fontFamily: "Inter",
            }}
         >
            <Backdrop />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
               <div
                  style={{
                     display: "flex",
                     alignItems: "center",
                     gap: 14,
                     fontSize: 24,
                     fontWeight: 500,
                     color: colors.accent,
                     letterSpacing: "2px",
                  }}
               >
                  NOTES FROM THE WORK
               </div>
               <span style={{ fontSize: 24, color: colors.muted }}>
                  {date} · {post.minutes} min read
               </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
               <div
                  style={{
                     display: "flex",
                     fontSize: titleSize,
                     fontWeight: 700,
                     lineHeight: 1.04,
                     letterSpacing: titleSize > 70 ? "-3px" : "-2px",
                     maxWidth: 1040,
                  }}
               >
                  {post.title}
               </div>
               {post.topics && post.topics.length > 0 && (
                  <div style={{ display: "flex", gap: 12 }}>
                     {post.topics.slice(0, 3).map((topic) => (
                        <Chip key={topic}>{topic}</Chip>
                     ))}
                  </div>
               )}
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
               <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                  <img
                     src={photo}
                     width={60}
                     height={60}
                     style={{ borderRadius: 999, objectFit: "cover", border: `2px solid ${colors.accent}` }}
                  />
                  <div style={{ display: "flex", flexDirection: "column" }}>
                     <span style={{ fontSize: 26, fontWeight: 500 }}>Joshua Dela Cruz</span>
                     <span style={{ fontSize: 20, color: colors.muted }}>Software Engineer</span>
                  </div>
               </div>
               <span style={{ fontSize: 26, fontWeight: 500, color: colors.accent }}>kamote.dev/blog</span>
            </div>
         </div>
      ),
      { ...ogSize, fonts }
   );
}

/** "JD" app icon on the dark green ground, used for icon.png and apple-icon.png. */
export async function renderIcon(size: number) {
   const bold = await readFile(path.join(assets, "fonts", "InterDisplay-Bold.otf"));
   return new ImageResponse(
      (
         <div
            style={{
               width: "100%",
               height: "100%",
               display: "flex",
               alignItems: "center",
               justifyContent: "center",
               background: colors.ground,
               backgroundImage:
                  "radial-gradient(circle at 70% 25%, rgba(100, 219, 163, 0.35) 0%, rgba(100, 219, 163, 0) 65%)",
               color: colors.accent,
               fontFamily: "Inter",
               fontWeight: 700,
               fontSize: size * 0.44,
               letterSpacing: `-${size * 0.02}px`,
            }}
         >
            JD
         </div>
      ),
      {
         width: size,
         height: size,
         fonts: [{ name: "Inter", data: bold, weight: 700, style: "normal" }],
      }
   );
}
