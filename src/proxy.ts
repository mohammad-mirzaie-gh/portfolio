import { NextResponse, type NextRequest } from "next/server";
import { detect } from "@/lib/threats";

// nothing is stored or logged here: a suspicious request is simply answered with another page
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const threat = detect(pathname + search, request.headers.get("user-agent") ?? "");
  if (!threat) return NextResponse.next();
  return NextResponse.rewrite(new URL(`${/^\/fa(\/|$)/.test(pathname) ? "/fa" : ""}/caught/${threat}`, request.url), { status: 403 });
}

export const config = { matcher: ["/((?!_next/static|_next/image).*)"] };
