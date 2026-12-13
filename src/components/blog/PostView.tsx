"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShareBar } from "@/components/blog/ShareBar";
import { formatDate, getPost, listPosts, type PublicPost } from "@/lib/blog";
import { applyPostMeta, postSchema, wordCount } from "@/lib/blogSeo";
import { postPath, type Post } from "@/lib/posts";
import { site } from "@/lib/site";

/* One page serves every /blog/<category>/<slug> address (see the rewrite in
   firebase.json), so a new blog opens without rebuilding the website. */
export function PostView() {
  const [post, setPost] = useState<Post | null>(null);
  const [more, setMore] = useState<PublicPost[]>([]);
  const [error, setError] = useState("");
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const slug = window.location.pathname.split("/").filter(Boolean).pop() ?? "";
    getPost(decodeURIComponent(slug))
      .then((p) => {
        setPost(p);
        /* An old or hand-typed address moves to the post's real one. */
        if (window.location.pathname !== postPath(p)) {
          window.history.replaceState(null, "", postPath(p) + window.location.search);
        }
        applyPostMeta(p);
        listPosts(1)
          .then((list) => setMore(list.items.filter((x) => x.slug !== p.slug).slice(0, 3)))
          .catch(() => {});
      })
      .catch((err: Error & { status?: number }) => {
        setError(err.message);
        setMissing(err.status === 404);
      });
  }, []);

  /* Every address under /blog/ is served by this one page, so the host cannot
     answer 404 for a post that does not exist. noindex keeps it out of search.
     Only for a real "not found": a server fault must not hide good posts. */
  useEffect(() => {
    if (!missing) return;
    const tag = document.createElement("meta");
    tag.name = "robots";
    tag.content = "noindex";
    document.head.appendChild(tag);
    document.title = `Page not found | ${site.name}`;
    return () => tag.remove();
  }, [missing]);

  const faqs = post?.seo?.faqs ?? [];

  return (
    /* min-h keeps the footer below the screen until the post has loaded, so
       nothing jumps when it appears. */
    <article className="shell min-h-[120svh] pt-32 pb-20 md:pt-40">
      {!post && (
        <>
          <Link href="/blog" className="text-sm text-(--accent-text)">← All blogs</Link>
          <p role="status" className="mt-8 text-fg-muted">{error || "Loading…"}</p>
          {!error && (
            <div aria-hidden="true" className="mt-6 animate-pulse space-y-4">
              <div className="h-12 w-4/5 rounded bg-glass-strong" />
              <div className="h-4 w-1/3 rounded bg-glass-strong" />
              <div className="aspect-[1200/628] w-full rounded-md bg-glass-strong" />
            </div>
          )}
        </>
      )}
      {post && (
        <>
          {postSchema(post).map((item, i) => (
            <script
              key={i}
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
            />
          ))}
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-xs text-fg-faint">
            <Link href="/" className="hover:text-accent">Home</Link> /
            <Link href="/blog" className="hover:text-accent">Blog</Link>
            {post.category && (
              <>
                {" / "}
                <a href={`/blog?category=${post.category.slug}`} className="hover:text-accent">
                  {post.category.name}
                </a>
              </>
            )}
          </nav>
          <h1 className="mt-5 text-[clamp(2rem,4.5vw,3rem)] text-fg">{post.title}</h1>
          <p className="mt-4 text-sm text-fg-faint">
            {formatDate(post.publishedAt ?? post.createdAt)} · {site.name} ·{" "}
            {Math.max(1, Math.round(wordCount(post.contentHtml) / 200))} min read
          </p>
          {post.coverImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.coverImage}
              alt={post.title}
              width={1200}
              height={628}
              fetchPriority="high"
              decoding="async"
              className="mt-8 aspect-[1200/628] w-full rounded-md object-cover"
            />
          )}
          {/* The backend cleans this HTML before it is stored. */}
          <div className="post-body mt-8" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

          {faqs.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl text-fg">Frequently asked questions</h2>
              <div className="mt-5 space-y-3">
                {faqs.map((f, i) => (
                  <details key={f.question} open={i === 0} className="card p-5">
                    <summary className="cursor-pointer font-semibold text-fg">{f.question}</summary>
                    <div className="post-body mt-3" dangerouslySetInnerHTML={{ __html: f.answerHtml }} />
                  </details>
                ))}
              </div>
            </section>
          )}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-line py-6">
            <ShareBar title={post.title} />
            <Link href="/blog" className="text-sm text-(--accent-text)">← All blogs</Link>
          </div>

          {more.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl text-fg">More articles</h2>
              <ul className="card mt-5 divide-y divide-line">
                {more.map((p) => (
                  <li key={p.postId} className="p-5">
                    <a href={postPath(p)} className="text-lg text-fg hover:text-(--accent-text)">{p.title}</a>
                    <p className="mt-1 line-clamp-2 text-sm text-fg-faint">{p.excerpt}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </article>
  );
}
