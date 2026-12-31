import { publisher } from "@/config/publishing";
export const dynamic = "force-static";
export function GET() {
  return new Response(
    publisher
      ? "google.com, " + publisher.slice(3) + ", DIRECT, f08c47fec0942fa0\n"
      : "# No authorized advertising sellers configured.\n",
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
