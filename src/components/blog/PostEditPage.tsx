"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { PostEditor } from "@/components/blog/PostEditor";
import type { InternalLink } from "@/components/blog/BlogEditor";
import { getAuth, NotSignedInError } from "@/lib/auth";
import { createPost, getMyPost, listMyPosts, postPath, updatePost, type Post, type PostInput } from "@/lib/posts";
import { listMyCategories, type Category } from "@/lib/catalog";

export const NOTICE_KEY = "onyxera_dashboard_notice";

/** Full-page editor at /dashboard/post (new) and /dashboard/post?id=123 (edit). */
export function PostEditPage() {
  const router = useRouter();
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState("");
  const [post, setPost] = useState<Post | null>(null);
  const [links, setLinks] = useState<InternalLink[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const toLogin = useCallback(() => router.replace("/login"), [router]);

  useEffect(() => {
    if (!getAuth()) {
      toLogin();
      return;
    }
    const id = Number(new URLSearchParams(window.location.search).get("id"));
    (async () => {
      try {
        const [loaded, list, cats] = await Promise.all([
          id > 0 ? getMyPost(id) : Promise.resolve(null),
          listMyPosts(1).catch(() => null),
          listMyCategories("blog").catch(() => []),
        ]);
        setPost(loaded);
        setCategories(cats);
        setLinks(
          (list?.items ?? [])
            .filter((p) => p.isPublished && p.postId !== id)
            .map((p) => ({ label: `Blog: ${p.title}`, href: postPath(p) }))
        );
        setState("ready");
      } catch (err) {
        if (err instanceof NotSignedInError) return toLogin();
        setError(err instanceof Error ? err.message : "Could not load the post.");
        setState("error");
      }
    })();
  }, [toLogin]);

  async function onSave(input: PostInput) {
    try {
      const saved = post ? await updatePost(post.postId, input) : await createPost(input);
      try {
        sessionStorage.setItem(
          NOTICE_KEY,
          `"${saved.title}" ${saved.isPublished ? "is published" : "was saved as a draft"}.`
        );
      } catch {}
      router.push("/dashboard");
    } catch (err) {
      if (err instanceof NotSignedInError) toLogin();
      throw err;
    }
  }

  if (state === "loading") {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-glass font-sans text-fg-faint">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading…
      </section>
    );
  }

  if (state === "error") {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-glass px-4 text-center">
        <p className="font-sans text-[#b91c1c]">{error}</p>
        <Link href="/dashboard" className="btn btn-secondary">
          Back to all posts
        </Link>
      </section>
    );
  }

  return (
    <PostEditor
      key={post?.postId ?? "new"}
      post={post}
      onClose={() => router.push("/dashboard")}
      onSave={onSave}
      internalLinks={links}
      categories={categories}
    />
  );
}
