interface Experience {
   title: string;
   datetime: string;
   engagement?: string;
   /** One-line summary shown on the home page. */
   summary?: string;
   company: { link?: string; name: string };
   responsibilities: string[];
}
