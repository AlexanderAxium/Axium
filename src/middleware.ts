import { type NextRequest, NextResponse } from "next/server";

/** Only the pictures go through here. */
export const config = { matcher: "/_next/image" };

/** Safari, and every browser of an iPhone or iPad: they all run on its engine. */
const isWebKit = (agent: string) =>
  agent.includes("AppleWebKit") && !/Chrome|Chromium|Android/.test(agent);

/**
 * Safari gets the pictures in WebP instead of AVIF. It announces both, but it decodes AVIF in the same frame in
 * which the picture comes into view: 25 to 72 ms without moving, each time a section came in (measured with the
 * system WebKit on the case pages, 2026-12-25). With WebP there was not a single jump. The rest of the browsers
 * keep AVIF, which weighs a third less.
 */
export function middleware(request: NextRequest) {
  if (!isWebKit(request.headers.get("user-agent") ?? ""))
    return NextResponse.next();
  const headers = new Headers(request.headers);
  headers.set("accept", "image/webp,*/*");
  return NextResponse.next({ request: { headers } });
}
