/** @type {import('next').NextConfig} */
const nextConfig = {
   async redirects() {
      return [
         {
            source: "/blog/why-persona-agents-are-bullshit",
            destination: "/blog/why-persona-agents-dont-do-the-job",
            permanent: true,
         },
      ];
   },
};

module.exports = nextConfig;
