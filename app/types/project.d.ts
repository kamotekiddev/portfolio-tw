interface ProjectArchitecture {
   client: { name: string; detail: string };
   servicesLabel: string;
   services: string[];
   backing: { name: string; detail: string }[];
}

interface Project {
   id: number;
   projectTitle: string;
   projectDescription: string;
   category: string;
   toolsUsed: string[];
   projectImageBanner?: string;
   imageAlt?: string;
   featuredOrder?: number;
   displaySummary?: string;
   projectKind?: string;
   "github-link"?: string;
   liveLinkLabel?: string;
   "live-link"?: string;
   /** Drawn as a small diagram when the project has no banner image. */
   architecture?: ProjectArchitecture;
}
