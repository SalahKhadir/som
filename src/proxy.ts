import { NextResponse, type NextRequest } from "next/server";
import { journalSlugs } from "@/content/journal-slugs";

const knownSlugs = new Set<string>(Object.values(journalSlugs));

function isKnownArticle(pathname: string) {
  try {
    const slug = decodeURIComponent(pathname.slice("/blog/".length).replace(/\/$/, ""));
    return knownSlugs.has(slug);
  } catch {
    return false;
  }
}

export function proxy(request: NextRequest) {
  if (isKnownArticle(request.nextUrl.pathname)) return NextResponse.next();

  // Cache Components would commit a 200 shell before the article calls notFound().
  const missing = request.nextUrl.clone();
  missing.pathname = "/404";
  return NextResponse.rewrite(missing, { status: 404 });
}

export const config = { matcher: "/blog/:slug" };
