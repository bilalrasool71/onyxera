/* What the public blog pages read: published posts and visible categories of
   this site only. The dashboard uses lib/posts.ts and lib/catalog.ts. */

import { API_URL, SITE_NAME } from "@/lib/auth";
import type { Category } from "@/lib/catalog";
import type { Post, PostListItem } from "@/lib/posts";
import { site } from "@/lib/site";

export type PublicPost = PostListItem;
export type Paged<T> = { items: T[]; page: number; totalPages: number };

declare global {
  interface Window {
    __post?: { url: string; res: Promise<Response> };
  }
}

async function get<T>(path: string): Promise<T> {
  let res: Response;
  try {
    /* A request the page already started (see app/blog/view/page.tsx). */
    const early = typeof window !== "undefined" ? window.__post : undefined;
    if (early && early.url === `${API_URL}${path}`) window.__post = undefined;
    res = await (early && early.url === `${API_URL}${path}` ? early.res : fetch(`${API_URL}${path}`));
  } catch {
    throw new Error("Could not reach the server. Please try again.");
  }
  const body = (await res.json().catch(() => null)) as
    | { success: boolean; message?: string; data?: T }
    | null;
  if (!res.ok || !body?.success || body.data === undefined) {
    /* The status tells a missing post from a server that is having trouble. */
    throw Object.assign(new Error(body?.message || `Request failed (${res.status}).`), {
      status: res.status,
    });
  }
  return body.data;
}

export function listPosts(page: number, category = "") {
  const q = new URLSearchParams({ siteName: SITE_NAME, page: String(page), pageSize: "12" });
  if (category) q.set("category", category);
  return get<Paged<PublicPost>>(`/api/posts?${q}`);
}

/** The post's address on the API. siteUrl and path make the backend send full
    links in its SEO data. */
export function postUrl(slug: string) {
  const q = new URLSearchParams({ siteUrl: site.url, path: "/blog" });
  return `${API_URL}/api/posts/by-slug/${SITE_NAME}/${encodeURIComponent(slug)}?${q}`;
}

export function getPost(slug: string) {
  return get<Post>(postUrl(slug).slice(API_URL.length));
}

export function listCategories() {
  return get<Category[]>(`/api/categories?siteName=${SITE_NAME}&type=blog`);
}

/* The backend stores UTC without a zone marker. */
export function formatDate(value: string) {
  const iso = /[zZ]|[+-]\d\d:?\d\d$/.test(value) ? value : `${value}Z`;
  return new Date(iso).toLocaleDateString("en-AU", {
    /* Fixed, so the date built into the page matches the one the browser draws. */
    timeZone: "Australia/Adelaide",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
