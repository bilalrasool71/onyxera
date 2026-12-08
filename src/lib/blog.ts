/* What the public blog pages read: published posts and visible categories of
   this site only. The dashboard uses lib/posts.ts and lib/catalog.ts. */

import { API_URL, SITE_NAME } from "@/lib/auth";
import type { Category } from "@/lib/catalog";
import type { Post, PostListItem } from "@/lib/posts";
import { site } from "@/lib/site";

export type PublicPost = PostListItem;
export type Paged<T> = { items: T[]; page: number; totalPages: number };

async function get<T>(path: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`);
  } catch {
    throw new Error("Could not reach the server. Please try again.");
  }
  const body = (await res.json().catch(() => null)) as
    | { success: boolean; message?: string; data?: T }
    | null;
  if (!res.ok || !body?.success || body.data === undefined) {
    throw new Error(body?.message || `Request failed (${res.status}).`);
  }
  return body.data;
}

export function listPosts(page: number, category = "") {
  const q = new URLSearchParams({ siteName: SITE_NAME, page: String(page), pageSize: "12" });
  if (category) q.set("category", category);
  return get<Paged<PublicPost>>(`/api/posts?${q}`);
}

/** siteUrl and path make the backend send full links in its SEO data. */
export function getPost(slug: string) {
  const q = new URLSearchParams({ siteUrl: site.url, path: "/blog" });
  return get<Post>(`/api/posts/by-slug/${SITE_NAME}/${encodeURIComponent(slug)}?${q}`);
}

export function listCategories() {
  return get<Category[]>(`/api/categories?siteName=${SITE_NAME}&type=blog`);
}

/* The backend stores UTC without a zone marker. */
export function formatDate(value: string) {
  const iso = /[zZ]|[+-]\d\d:?\d\d$/.test(value) ? value : `${value}Z`;
  return new Date(iso).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
