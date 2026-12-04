import Image from "next/image";
import portrait from "@/assets/profile.jpeg";

const skills = [
   {
      title: "Full-stack development",
      description:
         "Next.js, Vite, .NET, and Node.js, with PostgreSQL. Building features, integrating APIs, debugging, and maintaining software.",
   },
   {
      title: "System design",
      description:
         "Comparing architectural options and how components, services, and data fit together; currently exploring microservices.",
   },
   {
      title: "Testing",
      description:
         "Vitest and Jest on the frontend, xUnit for .NET, Jest for Node.js, Cypress for end-to-end tests, and Lighthouse for performance audits.",
   },
   {
      title: "Development and deployment",
      description:
         "Docker for local development; AWS EC2, Azure App Service, Azure Function Apps, and GitHub Actions with self-hosted runners.",
   },
   {
      title: "Mobile projects",
      description:
         "Expo and React Native, using NativeWind and TanStack Query in BukidLink.",
   },
   {
      title: "Working with AI",
      description:
         "AI supports my workflow, guided by clear requirements and checked against project standards. I’m exploring how it can make software more useful.",
   },
];

export default function AboutSection() {
   return (
      <section
         id="about"
         className="about-section content-width"
         aria-labelledby="about-heading"
      >
         <div className="about-top">
            <div className="about-portrait glass">
               <Image
                  src={portrait}
                  alt="Joshua Dela Cruz sitting in a café"
                  sizes="(max-width: 767px) calc(100vw - 52px), 360px"
               />
            </div>
            <div className="about-copy">
               <p className="kicker kicker-accent">03 — About</p>
               <h2 id="about-heading">I enjoy figuring out how a system should work.</h2>
               <p>
                  I’m a software engineer based in Metro Manila, currently
                  working at DXC Technology and occasionally taking on freelance
                  projects. I build full-stack applications with Next.js and
                  Vite on the frontend, .NET and Node.js on the backend, and
                  PostgreSQL for data storage.
               </p>
               <p>
                  The part I enjoy most is designing the solution: exploring
                  different architectures, comparing options, and deciding how
                  the pieces should fit together. I’m focused on growing as a
                  software engineer and expanding how I work with AI to build
                  useful, reliable software.
               </p>
            </div>
         </div>
         <div className="skills">
            <h3>From application code to delivery</h3>
            <dl className="skill-list">
               {skills.map(({ title, description }) => (
                  <div className="skill-card glass" key={title}>
                     <dt>{title}</dt>
                     <dd>{description}</dd>
                  </div>
               ))}
            </dl>
         </div>
      </section>
   );
}
