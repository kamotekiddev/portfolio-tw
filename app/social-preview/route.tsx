import { renderHomeImage } from "./og";

export const dynamic = "force-static";

export function GET() {
   return renderHomeImage();
}
