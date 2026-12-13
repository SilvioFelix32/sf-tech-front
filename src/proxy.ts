import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Edge proxy (Next.js). Mobile UA redirect removed in card 05 (D4).
 * Matcher kept for future cross-cutting rules without changing deploy config.
 */
export function proxy(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};