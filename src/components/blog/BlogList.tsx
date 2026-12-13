"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { formatDate, listCategories, listPosts, type Paged, type PublicPost } from "@/lib/blog";
import type { Category } from "@/lib/catalog";
import { postPath } from "@/lib/posts";

/* Read in the browser, so a new blog shows without rebuilding the website. */
export function BlogList({
  initialPosts,
  initialCategories = [],
}: {
  initialPosts?: Paged<PublicPost>;
  initialCategories?: Category[];
}) {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  /* null until the address has been read. */
  const [category, setCategory] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState<PublicPost[]>(initialPosts?.items ?? []);
  const [totalPages, setTotalPages] = useState(initialPosts?.totalPages ?? 1);
  const [status, setStatus] = useState(initialPosts?.items.length ? "" : "Loading…");
  /* True while the cards on screen are the ones built into the page. */
  const builtIn = useRef(Boolean(initialPosts?.items.length));

  useEffect(() => {
    const chosen = new URLSearchParams(window.location.search).get("category") ?? "";
    /* The built-in cards are all categories, so a filtered address drops them. */
    if (chosen) {
      builtIn.current = false;
      setPosts([]);
    }
    setCategory(chosen);
    listCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    if (category === null) return;
    let stale = false;
    if (!builtIn.current) setStatus("Loading…");
    builtIn.current = false;
    listPosts(page, category)
      .then((data) => {
        if (stale) return;
        setPosts((old) => (page === 1 ? data.items : [...old, ...data.items]));
        setTotalPages(data.totalPages);
        setStatus(page === 1 && data.items.length === 0 ? "No blogs yet." : "");
      })
      .catch(() => !stale && setStatus("Blogs could not be loaded. Please try again later."));
    return () => {
      stale = true;
    };
  }, [category, page]);

  function choose(slug: string) {
    /* Pressing the open tab again would empty the list and load nothing. */
    if (slug === category) return;
    window.history.replaceState(null, "", slug ? `/blog?category=${slug}` : "/blog");
    setPosts([]);
    setPage(1);
    setCategory(slug);
  }

  return (
    <div className="shell pb-20">
      <h2 className="text-[clamp(1.75rem,3.5vw,2.25rem)] text-fg">
        {categories.flatMap((c) => [c, ...c.children]).find((c) => c.slug === category)?.name ?? "All Articles"}
      </h2>
      <div role="group" aria-label="Blog categories" className="mt-5 mb-10 flex gap-7 overflow-x-auto border-b border-line">
        {[{ categoryId: 0, name: "All", slug: "" }, ...categories.flatMap((c) => [c, ...c.children])].map((c) => (
          <button
            key={c.categoryId}
            onClick={() => choose(c.slug)}
            aria-pressed={category === c.slug}
            className="blog-tab"
          >
            {c.name}
          </button>
        ))}
      </div>

      <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <li key={p.postId}>
            <a href={postPath(p)} className="card card-hover group flex h-full flex-col overflow-hidden">
              {p.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.coverImage} alt={p.title} loading="lazy" className="aspect-video w-full object-cover" />
              ) : (
                <div aria-hidden="true" className="grid aspect-video place-items-center bg-navy-900">
                  <span className="font-wordmark text-sm tracking-[0.25em] text-blue-300">ONYXERA</span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold tracking-wide text-(--accent-text) uppercase">
                  {formatDate(p.publishedAt ?? p.createdAt)}
                  {p.category && ` · ${p.category.name}`}
                </p>
                <h3 className="mt-3 text-xl leading-snug text-fg">{p.title}</h3>
                <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-fg-muted">{p.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-bold tracking-wide text-fg uppercase group-hover:text-accent">
                  Read more
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <p role="status" className="mt-6 text-fg-muted">{status}</p>
      {page < totalPages && !status && (
        <button onClick={() => setPage(page + 1)} className="btn btn-secondary mt-4">
          Load more
        </button>
      )}
    </div>
  );
}
