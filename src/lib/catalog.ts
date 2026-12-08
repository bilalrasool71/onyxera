/* This site's blog categories on the multi-site backend (/api/categories).
   Every call is pinned to SITE_NAME. */

import { SITE_NAME, authFetch } from "@/lib/auth";

export type CategoryType = "service" | "blog";

export type CategoryRef = { categoryId: number; name: string; slug: string; parentId?: number | null };

export type Category = {
  categoryId: number;
  type: CategoryType;
  parentId?: number | null;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  isActive: boolean;
  sortOrder: number;
  itemCount: number;
  children: Category[];
  parent?: CategoryRef | null;
};

export type CategoryInput = {
  type: CategoryType;
  parentId: number | null;
  name: string;
  slug?: string;
  description?: string;
  image?: string;
  metaTitle?: string;
  metaDescription?: string;
  isActive: boolean;
  sortOrder: number;
};

type ApiResponse<T> = { success: boolean; message?: string; data?: T; errors?: Record<string, string[]> };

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

// ------------------------------------------------------------ categories

/** The dashboard's tree: main categories with sub-categories, hidden ones included. */
export async function listMyCategories(type: CategoryType): Promise<Category[]> {
  return read(await authFetch(`/api/categories?siteName=${site}&type=${type}&includeInactive=true`));
}

export async function createCategory(input: CategoryInput): Promise<Category> {
  return read(await authFetch(`/api/categories?siteName=${site}`, { method: "POST", headers: json, body: JSON.stringify(input) }));
}

export async function updateCategory(id: number, input: CategoryInput): Promise<Category> {
  return read(await authFetch(`/api/categories/${id}`, { method: "PUT", headers: json, body: JSON.stringify(input) }));
}

export async function deleteCategory(id: number): Promise<void> {
  await read(await authFetch(`/api/categories/${id}`, { method: "DELETE" }));
}

/** Main categories and their sub-categories as one indented list, for <select>s. */
export function flattenCategories(tree: Category[]): { category: Category; depth: 0 | 1 }[] {
  return tree.flatMap((c) => [{ category: c, depth: 0 as const }, ...c.children.map((ch) => ({ category: ch, depth: 1 as const }))]);
}
