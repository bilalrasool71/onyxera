/* Images go through the backend, which saves them as WebP under 100 KB. */

import { SITE_NAME, authFetch } from "@/lib/auth";

export type UploadKind = "blog" | "category";

export async function uploadBlogImage(file: File, kind: UploadKind = "blog"): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  const res = await authFetch(
    `/api/uploads/image?siteName=${encodeURIComponent(SITE_NAME)}&kind=${kind}`,
    { method: "POST", body: form },
  );
  const body = (await res.json().catch(() => null)) as
    | { success: boolean; message?: string; data?: { url: string } }
    | null;
  if (!res.ok || !body?.success || !body.data) {
    throw new Error(body?.message || `Image upload failed (${res.status}).`);
  }
  return body.data.url;
}
