/* This site's blog posts on the multi-site backend (/api/posts).
   Every call is pinned to SITE_NAME, so only this site's posts are read or written. */

import { API_URL, SITE_NAME, authFetch } from "@/lib/auth";

export type PostFaq = { question: string; answer: string };

export type PostListItem = {
  postId: number;
  siteName: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  coverImage?: string | null;
  isPublished: boolean;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt?: string | null;
  category?: { categoryId: number; name: string; slug: string } | null;
};

/** What the backend works out for a post page (title, description, schema, FAQs). */
export type PostSeo = {
  title: string;
  description: string;
  url?: string | null;
  image?: string | null;
  schema: object[];
  faqs: { question: string; answerHtml: string; answerText: string }[];
};

export type Post = PostListItem & {
  contentHtml: string;
  /** FAQs as the backend stores them: HTML where each heading is a question and the answer follows. */
  faqs?: string | null;
  /** Custom values as saved; null means the backend makes them automatically. */
  metaTitle?: string | null;
  metaDescription?: string | null;
  seo?: PostSeo | null;
};

/** A post's address: /blog/<category>/<slug>, or /blog/<slug> without a category. */
export const postPath = (post: { slug: string; category?: { slug: string } | null }) =>
  post.category ? `/blog/${post.category.slug}/${post.slug}` : `/blog/${post.slug}`;

export type PostInput = {
  title: string;
  slug?: string;
  excerpt?: string;
  contentHtml: string;
  coverImage?: string;
  isPublished: boolean;
  /** FAQ HTML (see faqsToHtml); "" clears them. */
  faqs: string;
  /** Empty = let the backend make it from the post. */
  metaTitle?: string;
  metaDescription?: string;
  /** A blog category id; 0 removes the category. */
  categoryId?: number;
};

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** FAQ rows → the backend's FAQ HTML: each question an <h3>, its answer after it. */
export function faqsToHtml(rows: PostFaq[]): string {
  return rows
    .filter((r) => r.question.trim() && r.answer.replace(/<[^>]*>/g, "").trim())
    .map((r) => `<h3>${escapeHtml(r.question.trim())}</h3>${r.answer.trim()}`)
    .join("");
}

/** The backend's FAQ HTML → rows. Same rule as the backend: every heading starts a question. */
export function faqsFromHtml(html: string | null | undefined): PostFaq[] {
  if (!html?.trim()) return [];
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  const rows: PostFaq[] = [];
  let current: PostFaq | null = null;
  for (const node of Array.from(doc.body.firstElementChild?.childNodes ?? [])) {
    if (node instanceof HTMLElement && /^H[2-6]$/.test(node.tagName)) {
      current = { question: (node.textContent ?? "").trim(), answer: "" };
      rows.push(current);
    } else if (current) {
      current.answer += node instanceof HTMLElement ? node.outerHTML : escapeHtml(node.textContent ?? "");
    }
  }
  return rows.filter((r) => r.question);
}

type ApiResponse<T> = { success: boolean; message?: string; data?: T; errors?: Record<string, string[]> };
type Paged<T> = { items: T[]; page: number; pageSize: number; totalCount: number };

async function read<T>(res: Response): Promise<T> {
  const body = (await res.json().catch(() => null)) as ApiResponse<T> | null;
  if (!res.ok || !body?.success || body.data === undefined) {
    const validation = body?.errors ? Object.values(body.errors).flat()[0] : undefined;
    throw new Error(body?.message || validation || `Request failed (${res.status}).`);
  }
  return body.data;
}

const site = encodeURIComponent(SITE_NAME);
const json = { "Content-Type": "application/json" };

/** Dashboard list: this site's posts, drafts included, newest first. */
export async function listMyPosts(page = 1, search = ""): Promise<Paged<PostListItem>> {
  const q = new URLSearchParams({ siteName: SITE_NAME, includeDrafts: "true", page: String(page), pageSize: "20" });
  if (search.trim()) q.set("search", search.trim());
  return read(await authFetch(`/api/posts?${q}`));
}

export async function getMyPost(id: number): Promise<Post> {
  return read(await authFetch(`/api/posts/${id}`));
}

export async function createPost(input: PostInput): Promise<Post> {
  return read(await authFetch(`/api/posts?siteName=${site}`, { method: "POST", headers: json, body: JSON.stringify(input) }));
}

export async function updatePost(id: number, input: PostInput): Promise<Post> {
  return read(await authFetch(`/api/posts/${id}`, { method: "PUT", headers: json, body: JSON.stringify(input) }));
}

export async function deletePost(id: number): Promise<void> {
  await read(await authFetch(`/api/posts/${id}`, { method: "DELETE" }));
}

/** Public reads for the website itself — published posts only. */
export async function listPublishedPosts(page = 1): Promise<Paged<PostListItem>> {
  const q = new URLSearchParams({ siteName: SITE_NAME, page: String(page), pageSize: "50" });
  return read(await fetch(`${API_URL}/api/posts?${q}`));
}

export async function getPublishedPost(slug: string): Promise<Post> {
  return read(await fetch(`${API_URL}/api/posts/by-slug/${site}/${encodeURIComponent(slug)}`));
}
