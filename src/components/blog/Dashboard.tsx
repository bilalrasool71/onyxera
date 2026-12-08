"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { getAuth, logout, NotSignedInError, type AuthData } from "@/lib/auth";
import Link from "next/link";
import { deletePost, listMyPosts, postPath, type PostListItem } from "@/lib/posts";
import { NOTICE_KEY } from "@/components/blog/PostEditPage";
import { DashboardShell } from "@/components/blog/DashboardShell";

function formatDate(value?: string | null) {
  if (!value) return "—";
  // The backend sends UTC without a zone marker.
  const iso = /[zZ]|[+-]\d\d:?\d\d$/.test(value) ? value : `${value}Z`;
  return new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
}

export function Dashboard() {
  const router = useRouter();
  const [auth, setAuth] = useState<AuthData | null>(null);
  const [posts, setPosts] = useState<PostListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [deleting, setDeleting] = useState<number | null>(null);

  const signedOut = useCallback(() => {
    router.replace("/login");
  }, [router]);

  /* Any call that finds the session gone sends the user back to the login page. */
  const handle = useCallback(
    (err: unknown) => {
      if (err instanceof NotSignedInError) signedOut();
      else setError(err instanceof Error ? err.message : "Something went wrong.");
    },
    [signedOut]
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await listMyPosts(page, query);
      setPosts(data.items);
      setTotal(data.totalCount);
    } catch (err) {
      handle(err);
    } finally {
      setLoading(false);
    }
  }, [page, query, handle]);

  useEffect(() => {
    const current = getAuth();
    if (!current) {
      signedOut();
      return;
    }
    setAuth(current);
    // A message left by the post page after saving.
    try {
      const saved = sessionStorage.getItem(NOTICE_KEY);
      if (saved) {
        setNotice(saved);
        sessionStorage.removeItem(NOTICE_KEY);
      }
    } catch {}
  }, [signedOut]);

  useEffect(() => {
    if (auth) load();
  }, [auth, load]);

  async function onDelete(post: PostListItem) {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    setDeleting(post.postId);
    setError("");
    try {
      await deletePost(post.postId);
      setNotice(`"${post.title}" was deleted.`);
      await load();
    } catch (err) {
      handle(err);
    } finally {
      setDeleting(null);
    }
  }


  if (!auth) return <div className="h-[60vh]" />;

  const pages = Math.max(1, Math.ceil(total / 20));

  return (
    <DashboardShell
      title="Blog Posts"
      actions={
        <Link href="/dashboard/post" className="btn btn-primary inline-flex items-center gap-2">
          <Plus size={18} /> New Post
        </Link>
      }
    >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPage(1);
            setQuery(search);
          }}
          className="mt-8 flex max-w-[480px] items-center rounded-[6px] border border-line-strong bg-surface px-4 focus-within:border-accent"
        >
          <Search size={18} className="shrink-0 text-fg-faint" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts by title"
            className="w-full bg-transparent px-3 py-3 font-sans text-[15px] text-fg outline-none"
          />
        </form>

        {notice && (
          <p className="mt-6 rounded-[6px] bg-[#ecfdf5] px-4 py-3 font-sans text-[14px] text-[#047857]">{notice}</p>
        )}
        {error && (
          <p role="alert" className="mt-6 rounded-[6px] bg-[#fef2f2] px-4 py-3 font-sans text-[14px] text-[#b91c1c]">
            {error}
          </p>
        )}

        <div className="mt-6 overflow-hidden rounded-[12px] bg-surface shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-16 font-sans text-fg-faint">
              <Loader2 size={18} className="animate-spin" /> Loading posts…
            </div>
          ) : posts.length === 0 ? (
            <div className="py-16 text-center font-sans text-fg-faint">
              {query ? "No posts match your search." : "No posts yet. Click “New Post” to write the first one."}
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {posts.map((p) => (
                <li key={p.postId} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase ${
                          p.isPublished ? "bg-[#ecfdf5] text-[#047857]" : "bg-[#fff7ed] text-[#c2410c]"
                        }`}
                      >
                        {p.isPublished ? "Published" : "Draft"}
                      </span>
                      <h2 className="truncate font-display text-[17px] font-bold text-fg">{p.title}</h2>
                    </div>
                    <p className="mt-1 truncate font-sans text-[13px] text-fg-faint">
                      {postPath(p)} · {p.isPublished ? `Published ${formatDate(p.publishedAt)}` : `Created ${formatDate(p.createdAt)}`}
                      {p.updatedAt ? ` · Edited ${formatDate(p.updatedAt)}` : ""}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Link
                      href={`/dashboard/post?id=${p.postId}`}
                      className="inline-flex items-center gap-1.5 rounded-[6px] border border-line-strong px-3 py-2 font-sans text-[13px] font-semibold text-fg transition hover:border-accent hover:text-accent"
                    >
                      <Pencil size={15} /> Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => onDelete(p)}
                      disabled={deleting === p.postId}
                      className="inline-flex items-center gap-1.5 rounded-[6px] border border-line-strong px-3 py-2 font-sans text-[13px] font-semibold text-fg transition hover:border-red-500 hover:text-red-600 disabled:opacity-60"
                    >
                      {deleting === p.postId ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />} Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {pages > 1 && (
          <div className="mt-6 flex items-center justify-center gap-3 font-sans text-[14px]">
            <button type="button" disabled={page <= 1} onClick={() => setPage((n) => n - 1)} className="btn btn-secondary disabled:opacity-50">
              Previous
            </button>
            <span className="text-fg-faint">
              Page {page} of {pages}
            </span>
            <button type="button" disabled={page >= pages} onClick={() => setPage((n) => n + 1)} className="btn btn-secondary disabled:opacity-50">
              Next
            </button>
          </div>
        )}
    </DashboardShell>
  );
}
