import Link from "next/link";

export default function Logo() {
   return (
      <Link className="wordmark" href="/" aria-label="Joshua Dela Cruz, home">
         <span className="wordmark-mark" aria-hidden="true">
            JD
         </span>
         <span className="wordmark-name">Joshua Dela Cruz</span>
      </Link>
   );
}
