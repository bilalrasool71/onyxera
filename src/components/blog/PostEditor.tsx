"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Loader2, Plus, Trash2 } from "lucide-react";
import { BlogEditor, type InternalLink } from "@/components/blog/BlogEditor";
import { faqsFromHtml, faqsToHtml, postPath } from "@/lib/posts";
import { flattenCategories, type Category } from "@/lib/catalog";
import { ImageUploadButton } from "@/components/blog/ImageUploadButton";
import type { Post, PostFaq, PostInput } from "@/lib/posts";
import { autoDescription, autoTitle, firstImage } from "@/lib/blogSeo";

type FaqRow = PostFaq & { id: number };
let nextFaqId = 1;
const newRow = (f: PostFaq): FaqRow => ({ ...f, id: nextFaqId++ });

function htmlTextLength(html: string) {
  const div = document.createElement("div");
  div.innerHTML = html;
  return (div.textContent || "").trim().length;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function seoBarColor(len: number, min: number, max: number) {
  if (len === 0) return "bg-glass-strong";
  if (len < min || len > max) return "bg-[#f59e0b]";
  return "bg-[#22c55e]";
}

const META_TITLE_MAX = 60;
const META_DESC_MIN = 120;
const META_DESC_MAX = 160;
const MAX_FAQS = 30;

const field =
  "w-full rounded-[6px] border border-line-strong bg-surface px-4 py-3 font-sans text-[15px] text-fg outline-none transition-colors focus:border-accent";
const labelCls = "mb-2 block font-sans text-[13px] font-semibold uppercase text-fg";

/** Create or edit one of this site's posts, with its own FAQs and SEO fields. */
export function PostEditor({
  post,
  onClose,
  onSave,
  internalLinks = [],
  categories = [],
}: {
  /** The post being edited, or null for a new one. */
  post: Post | null;
  onClose: () => void;
  onSave: (input: PostInput) => Promise<void>;
  /** Other posts on this site, offered as internal links in the editor. */
  internalLinks?: InternalLink[];
  /** This site's blog categories (main with sub-categories) to file the post under. */
  categories?: Category[];
}) {
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [focusKeyword, setFocusKeyword] = useState("");
  const [seoTitle, setSeoTitle] = useState(post?.metaTitle ?? "");
  const [metaDescription, setMetaDescription] = useState(post?.metaDescription ?? "");
  const [image, setImage] = useState(post?.coverImage ?? "");
  const [categoryId, setCategoryId] = useState<number>(post?.category?.categoryId ?? 0);
  const [content, setContent] = useState(post?.contentHtml ?? "");
  const [faqs, setFaqs] = useState<FaqRow[]>(() => faqsFromHtml(post?.faqs).map(newRow));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState<"draft" | "publish" | null>(null);

  // Warn before leaving with unsaved changes (closing the tab or reloading).
  const [dirty, setDirty] = useState(false);
  useEffect(() => {
    if (!dirty || saving) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, saving]);

  function handleTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  function setFaq(id: number, patch: Partial<PostFaq>) {
    setFaqs((rows) => rows.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  }

  async function save(publish: boolean) {
    setError("");
    const finalSlug = slugify(slug || title);
    if (!title.trim() || !finalSlug || htmlTextLength(content) === 0) {
      setError("Please fill in the title and the content.");
      return;
    }
    const half = faqs.find((f) => Boolean(f.question.trim()) !== htmlTextLength(f.answer) > 0);
    if (half) {
      setError("Every FAQ needs both a question and an answer (or remove the empty one).");
      return;
    }

    setSaving(publish ? "publish" : "draft");
    try {
      await onSave({
        title: title.trim(),
        slug: finalSlug,
        excerpt: metaDescription.trim() || undefined,
        contentHtml: content,
        // No featured image chosen: the first picture in the post is used.
        coverImage: image.trim() || firstImage(content),
        isPublished: publish,
        faqs: faqsToHtml(faqs),
        // Empty = made automatically from the post (title + site name, opening sentences).
        metaTitle: seoTitle.trim(),
        metaDescription: metaDescription.trim(),
        categoryId,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the post.");
      setSaving(null);
    }
  }

  // What search engines will get: what was typed, otherwise the automatic value.
  const finalTitle = seoTitle.trim() || (title.trim() ? autoTitle(title.trim()) : "");
  const finalDescription = metaDescription.trim() || autoDescription(content);
  const titleLen = finalTitle.length;
  const descLen = finalDescription.length;
  const kw = focusKeyword.trim().toLowerCase();
  const keywordInTitle = kw.length > 0 && finalTitle.toLowerCase().includes(kw);
  const keywordInDesc = kw.length > 0 && finalDescription.toLowerCase().includes(kw);

  return (
    <section className="bg-glass py-10 lg:py-14">
      <div className="mx-auto w-full max-w-[1400px] px-4 lg:px-8">
        <button
          type="button"
          onClick={onClose}
          disabled={Boolean(saving)}
          className="inline-flex items-center gap-2 font-sans text-[13px] font-semibold uppercase text-fg-faint transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all posts
        </button>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-[28px] leading-[1.2] lg:text-[36px]">{post ? "Edit Post" : "Add New Post"}</h1>
            <p className="mt-1 font-sans text-[14px] text-fg-faint">
              {post?.isPublished ? "This post is live on the blog." : "Save as a draft, or publish it to the blog."}
            </p>
          </div>
          {post?.isPublished && (
            <a
              href={postPath(post)}
              target="_blank"
              rel="noopener"
              className="font-sans text-[14px] font-semibold text-accent underline hover:text-fg"
            >
              View on the blog ↗
            </a>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            save(true);
          }}
          onInput={() => setDirty(true)}
          className="mt-8 rounded-[14px] bg-surface p-6 shadow-[0_10px_40px_rgba(0,0,0,0.06)] lg:p-10"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
            <div className="flex min-w-0 flex-col gap-6">
              <div>
                <label className={labelCls} htmlFor="pe-title">Post Title *</label>
                <input
                  id="pe-title"
                  type="text"
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. 5 Ways to Automate Your Business"
                  className={field}
                />
              </div>

              <div>
                <label className={labelCls} htmlFor="pe-slug">URL Slug *</label>
                <div className="flex items-center rounded-[6px] border border-line-strong px-4 py-3 font-sans text-[15px] focus-within:border-accent">
                  <span className="shrink-0 text-fg-faint">/blog/…/</span>
                  <input
                    id="pe-slug"
                    type="text"
                    value={slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setSlug(slugify(e.target.value));
                    }}
                    placeholder="post-url-slug"
                    className="w-full bg-transparent text-fg outline-none"
                  />
                </div>
                <p className="mt-1.5 font-sans text-[13px] text-fg-faint">
                  If this slug is already used by another post, a number is added to it.
                </p>
              </div>

              <div>
                <label className={labelCls} htmlFor="pe-cat">Category</label>
                <select id="pe-cat" value={categoryId} onChange={(e) => setCategoryId(Number(e.target.value))} className={field}>
                  <option value={0}>— No category —</option>
                  {flattenCategories(categories).map(({ category: c, depth }) => (
                    <option key={c.categoryId} value={c.categoryId}>
                      {depth ? "— " : ""}
                      {c.name}
                      {c.isActive ? "" : " (hidden)"}
                    </option>
                  ))}
                </select>
                {categories.length === 0 && (
                  <p className="mt-1.5 font-sans text-[12px] text-fg-faint">Add blog categories on the Categories tab.</p>
                )}
              </div>

              <div>
                <label className={labelCls} htmlFor="pe-image">Featured Image</label>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                  <ImageUploadButton label="Upload from computer" onUploaded={setImage} className="shrink-0" />
                  <input
                    id="pe-image"
                    type="url"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="…or paste an image address (https://)"
                    className={field}
                  />
                </div>
                {image.trim() ? (
                  <div className="mt-3 flex items-start gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element -- preview of a remote upload */}
                    <img src={image} alt="Featured image preview" className="h-[120px] w-[180px] rounded-[8px] border border-line object-cover" />
                    <button
                      type="button"
                      onClick={() => setImage("")}
                      className="font-sans text-[13px] text-fg-faint underline hover:text-[#b91c1c]"
                    >
                      Remove image
                    </button>
                  </div>
                ) : (
                  <p className="mt-1.5 font-sans text-[13px] text-fg-faint">
                    Shown on the blog list and when the post is shared. Landscape images look best.
                  </p>
                )}
              </div>

              <div>
                <span className={labelCls}>Content *</span>
                <BlogEditor
                  value={content}
                  onChange={setContent}
                  extraLinks={internalLinks}
                  placeholder="Write the post here. Use headings (H2, H3), lists, links to other pages or sites, and images."
                />
              </div>

              {/* This post's own FAQs */}
              <div className="rounded-[10px] border border-line p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-sans text-[15px] font-bold uppercase tracking-[0.5px] text-fg">
                      FAQs
                    </h3>
                    <p className="mt-0.5 font-sans text-[13px] text-fg-faint">
                      Shown under this post as open/close questions, and added to Google as FAQ data. Optional.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={faqs.length >= MAX_FAQS}
                    onClick={() => setFaqs((rows) => [...rows, newRow({ question: "", answer: "" })])}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-[6px] border border-accent px-3 py-2 font-sans text-[13px] font-semibold text-accent transition hover:bg-accent hover:text-navy-900 disabled:opacity-50"
                  >
                    <Plus size={15} /> Add FAQ
                  </button>
                </div>

                {faqs.length === 0 ? (
                  <p className="mt-4 font-sans text-[14px] text-fg-faint">No FAQs yet.</p>
                ) : (
                  <ol className="mt-4 flex flex-col gap-4">
                    {faqs.map((faq, i) => (
                      <li key={faq.id} className="rounded-[8px] bg-glass p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="font-sans text-[12px] font-semibold uppercase text-fg-faint">
                            Question {i + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => setFaqs((rows) => rows.filter((row) => row.id !== faq.id))}
                            aria-label={`Remove FAQ ${i + 1}`}
                            className="text-fg-faint transition hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <input
                          type="text"
                          value={faq.question}
                          maxLength={300}
                          onChange={(e) => setFaq(faq.id, { question: e.target.value })}
                          placeholder="Question"
                          className={field}
                        />
                        <div className="mt-2">
                          <BlogEditor
                            compact
                            value={faq.answer}
                            onChange={(html) => setFaq(faq.id, { answer: html })}
                            extraLinks={internalLinks}
                            placeholder="Answer — you can add links, bold text and lists"
                          />
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>

            {/* SEO sidebar */}
            <div className="flex h-fit flex-col gap-6 rounded-[10px] bg-glass p-6 lg:sticky lg:top-28">
              <h3 className="font-sans text-[15px] font-bold uppercase tracking-[0.5px] text-fg">
                SEO Settings
              </h3>
              <p className="-mt-3 font-sans text-[13px] text-fg-faint">
                Automatic: title, description, address, schema (article, breadcrumb, FAQ) and sharing
                tags. Type here only to change them.
              </p>

              <div>
                <label className={labelCls} htmlFor="pe-kw">Focus Keyword <span className="normal-case font-normal text-fg-faint">(checker only, not saved)</span></label>
                <input
                  id="pe-kw"
                  type="text"
                  value={focusKeyword}
                  maxLength={100}
                  onChange={(e) => setFocusKeyword(e.target.value)}
                  placeholder="e.g. business automation"
                  className={field}
                />
                {kw && (
                  <ul className="mt-2 flex flex-col gap-1 font-sans text-[13px]">
                    <li className={keywordInTitle ? "text-[#22c55e]" : "text-[#f59e0b]"}>
                      {keywordInTitle ? "✓" : "!"} Keyword {keywordInTitle ? "found" : "missing"} in SEO title
                    </li>
                    <li className={keywordInDesc ? "text-[#22c55e]" : "text-[#f59e0b]"}>
                      {keywordInDesc ? "✓" : "!"} Keyword {keywordInDesc ? "found" : "missing"} in meta description
                    </li>
                  </ul>
                )}
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="font-sans text-[13px] font-semibold uppercase text-fg" htmlFor="pe-seo">
                    SEO Title
                  </label>
                  <span className="font-sans text-[12px] text-fg-faint">{titleLen}/{META_TITLE_MAX}</span>
                </div>
                <input
                  id="pe-seo"
                  type="text"
                  value={seoTitle}
                  maxLength={120}
                  onChange={(e) => {
                    setSeoTitle(e.target.value);
                  }}
                  placeholder={finalTitle || "Automatic from the title"}
                  className={field}
                />
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-glass-strong">
                  <div
                    className={`h-full transition-all ${seoBarColor(titleLen, 30, META_TITLE_MAX)}`}
                    style={{ width: `${Math.min(100, (titleLen / META_TITLE_MAX) * 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="font-sans text-[13px] font-semibold uppercase text-fg" htmlFor="pe-desc">
                    Meta Description
                  </label>
                  <span className="font-sans text-[12px] text-fg-faint">{descLen}/{META_DESC_MAX}</span>
                </div>
                <textarea
                  id="pe-desc"
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder={finalDescription || "Automatic from the opening of the post"}
                  rows={4}
                  maxLength={META_DESC_MAX}
                  className={`${field} resize-none leading-[1.5]`}
                />
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-glass-strong">
                  <div
                    className={`h-full transition-all ${seoBarColor(descLen, META_DESC_MIN, META_DESC_MAX)}`}
                    style={{ width: `${Math.min(100, (descLen / META_DESC_MAX) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="rounded-[8px] border border-line-strong bg-[#fff] p-4">
                <p className="mb-1 font-sans text-[12px] uppercase tracking-wide text-[#5f6368]">Search preview</p>
                <p className="truncate text-[18px] text-[#1a0dab]">{finalTitle || "Post title"}</p>
                <p className="truncate text-[13px] text-[#006621]">
                  onyxeratech.com
                  {postPath({
                    slug: slug || "post-url-slug",
                    category: flattenCategories(categories).find((x) => x.category.categoryId === categoryId)?.category,
                  })}
                </p>
                <p className="line-clamp-2 font-sans text-[13px] leading-[1.4] text-[#4d5156]!">
                  {finalDescription || "Your meta description will appear here."}
                </p>
              </div>
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-6 rounded-[6px] bg-[#fef2f2] px-4 py-3 font-sans text-[14px] text-[#b91c1c]">
              {error}
            </p>
          )}

          <div className="sticky bottom-0 z-10 -mx-6 mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-line bg-surface/95 py-4 pr-20 pl-6 backdrop-blur lg:-mx-10 lg:pl-10">
            <button type="button" onClick={onClose} disabled={Boolean(saving)} className="btn btn-secondary">
              Cancel
            </button>
            <button
              type="button"
              onClick={() => save(false)}
              disabled={Boolean(saving)}
              className="btn btn-secondary inline-flex items-center gap-2"
            >
              {saving === "draft" && <Loader2 size={16} className="animate-spin" />}
              {post?.isPublished ? "Unpublish (draft)" : "Save Draft"}
            </button>
            <button type="submit" disabled={Boolean(saving)} className="btn btn-primary inline-flex items-center gap-2">
              {saving === "publish" && <Loader2 size={16} className="animate-spin" />}
              {post?.isPublished ? "Update Post" : "Publish Post"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
