import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  isMobileQaBypassEnabled,
  shouldRedirectMobileToBlockPage,
} from "./lib/mobile-proxy-guard";

export function proxy(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") || "";
  const qaBypass = isMobileQaBypassEnabled();

  if (
    shouldRedirectMobileToBlockPage({
      userAgent,
      pathname: request.nextUrl.pathname,
      qaBypass,
    })
  ) {
    return NextResponse.redirect(new URL("/mobile", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};