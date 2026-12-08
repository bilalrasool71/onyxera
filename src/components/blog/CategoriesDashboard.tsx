"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownRight, EyeOff, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { DashboardShell, Notice } from "@/components/blog/DashboardShell";
import { BlogEditor } from "@/components/blog/BlogEditor";
import { ImageUploadButton } from "@/components/blog/ImageUploadButton";
import { NotSignedInError } from "@/lib/auth";
import {
  createCategory,
  deleteCategory,
  listMyCategories,
  updateCategory,
  type Category,
  type CategoryInput,
  type CategoryType,
} from "@/lib/catalog";

const field =
  "w-full rounded-[6px] border border-line-strong bg-surface px-4 py-3 font-sans text-[15px] text-fg outline-none transition-colors focus:border-accent";
const labelCls = "mb-2 block font-sans text-[13px] font-semibold uppercase text-fg";

/** /dashboard/categories — the site's blog categories, with sub-categories. */
export function CategoriesDashboard() {
  const router = useRouter();
  const type: CategoryType = "blog";
  const [tree, setTree] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<Category | "new" | null>(null);
  const [deleting, setDeleting] = useState<number | null>(null);

  const handle = useCallback(
    (err: unknown) => {
      if (err instanceof NotSignedInError) router.replace("/login");
      else setError(err instanceof Error ? err.message : "Something went wrong.");
    },
    [router]
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setTree(await listMyCategories(type));
    } catch (err) {
      handle(err);
    } finally {
      setLoading(false);
    }
  }, [type, handle]);

  useEffect(() => {
    load();
  }, [load]);

  async function onDelete(c: Category) {
    if (!window.confirm(`Delete the category "${c.name}"?`)) return;
    setDeleting(c.categoryId);
    setError("");
    setNotice("");
    try {
      await deleteCategory(c.categoryId);
      setNotice(`"${c.name}" was deleted.`);
      await load();
    } catch (err) {
      handle(err);
    } finally {
      setDeleting(null);
    }
  }

  async function onSaved(message: string) {
    setEditing(null);
    setNotice(message);
    await load();
  }

  return (
    <DashboardShell
      title="Blog Categories"
      actions={
        <button
          type="button"
          onClick={() => {
            setNotice("");
            setEditing("new");
          }}
          className="btn btn-primary inline-flex items-center gap-2"
        >
          <Plus size={18} /> New Category
        </button>
      }
    >
      {notice && <Notice kind="ok">{notice}</Notice>}
      {error && <Notice kind="error">{error}</Notice>}

      {editing && (
        <CategoryForm
          key={editing === "new" ? `new-${type}` : editing.categoryId}
          type={type}
          category={editing === "new" ? null : editing}
          mains={tree}
          onCancel={() => setEditing(null)}
          onSaved={onSaved}
          onError={handle}
        />
      )}

      <div className="mt-6 overflow-hidden rounded-[12px] bg-surface shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 font-sans text-fg-faint">
            <Loader2 size={18} className="animate-spin" /> Loading categories…
          </div>
        ) : tree.length === 0 ? (
          <div className="py-16 text-center font-sans text-fg-faint">
            No {type} categories yet. Click “New Category” to add the first one.
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {tree.flatMap((main) => [main, ...main.children]).map((c) => {
              const isSub = c.parentId != null;
              return (
                <li key={c.categoryId} className={`flex flex-col gap-3 py-4 pr-5 sm:flex-row sm:items-center ${isSub ? "pl-10 bg-glass" : "pl-5"}`}>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {isSub && <CornerDownRight size={15} className="text-fg-faint" />}
                      <h2 className={`truncate font-display font-bold text-fg ${isSub ? "text-[15px]" : "text-[17px]"}`}>{c.name}</h2>
                      {!c.isActive && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#fff7ed] px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase text-[#c2410c]">
                          <EyeOff size={11} /> Hidden
                        </span>
                      )}
                    </div>
                    <p className="mt-1 truncate font-sans text-[13px] text-fg-faint">
                      /{c.slug} · {c.itemCount} {c.itemCount === 1 ? "post" : "posts"}
                      {!isSub && c.children.length > 0 ? ` · ${c.children.length} sub-categor${c.children.length === 1 ? "y" : "ies"}` : ""}
                      {` · Order ${c.sortOrder}`}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setNotice("");
                        setEditing(c);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-[6px] border border-line-strong px-3 py-2 font-sans text-[13px] font-semibold text-fg transition hover:border-accent hover:text-accent"
                    >
                      <Pencil size={15} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(c)}
                      disabled={deleting === c.categoryId}
                      className="inline-flex items-center gap-1.5 rounded-[6px] border border-line-strong px-3 py-2 font-sans text-[13px] font-semibold text-fg transition hover:border-red-500 hover:text-red-600 disabled:opacity-60"
                    >
                      {deleting === c.categoryId ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />} Delete
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </DashboardShell>
  );
}

function CategoryForm({
  type,
  category,
  mains,
  onCancel,
  onSaved,
  onError,
}: {
  type: CategoryType;
  category: Category | null;
  mains: Category[];
  onCancel: () => void;
  onSaved: (message: string) => Promise<void>;
  onError: (err: unknown) => void;
}) {
  const [name, setName] = useState(category?.name ?? "");
  const [parentId, setParentId] = useState<number | null>(category?.parentId ?? null);
  const [slug, setSlug] = useState(category?.slug ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [image, setImage] = useState(category?.image ?? "");
  const [isActive, setIsActive] = useState(category?.isActive ?? true);
  const [sortOrder, setSortOrder] = useState(String(category?.sortOrder ?? 0));
  const [metaTitle, setMetaTitle] = useState(category?.metaTitle ?? "");
  const [metaDescription, setMetaDescription] = useState(category?.metaDescription ?? "");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  // A category that has sub-categories must stay a main one; nothing goes under itself.
  const hasChildren = (category?.children.length ?? 0) > 0;
  const parentChoices = mains.filter((m) => m.categoryId !== category?.categoryId);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    if (!name.trim()) {
      setFormError("Please enter a name.");
      return;
    }
    const input: CategoryInput = {
      type,
      parentId,
      name: name.trim(),
      slug: slug.trim() || undefined,
      description: description || undefined,
      image: image.trim() || undefined,
      metaTitle: metaTitle.trim() || undefined,
      metaDescription: metaDescription.trim() || undefined,
      isActive,
      sortOrder: Number(sortOrder) || 0,
    };
    setSaving(true);
    try {
      const saved = category ? await updateCategory(category.categoryId, input) : await createCategory(input);
      await onSaved(`"${saved.name}" was ${category ? "updated" : "added"}.`);
    } catch (err) {
      setSaving(false);
      if (err instanceof NotSignedInError) onError(err);
      else setFormError(err instanceof Error ? err.message : "Could not save the category.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 rounded-[12px] bg-surface p-6 shadow-[0_10px_40px_rgba(0,0,0,0.06)] lg:p-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-[20px] font-bold text-fg">
          {category ? `Edit “${category.name}”` : `New ${type} category`}
        </h2>
        <button type="button" onClick={onCancel} aria-label="Close" className="text-fg-faint hover:text-fg">
          <X size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="cat-name">Name *</label>
          <input id="cat-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={150} className={field} placeholder="e.g. Automation" />
        </div>
        <div>
          <label className={labelCls} htmlFor="cat-parent">Main category</label>
          <select
            id="cat-parent"
            value={parentId ?? ""}
            disabled={hasChildren}
            onChange={(e) => setParentId(e.target.value ? Number(e.target.value) : null)}
            className={field}
          >
            <option value="">— None: this is a main category —</option>
            {parentChoices.map((m) => (
              <option key={m.categoryId} value={m.categoryId}>
                {m.name}
              </option>
            ))}
          </select>
          <p className="mt-1.5 font-sans text-[12px] text-fg-faint">
            {hasChildren ? "It has sub-categories, so it stays a main category." : "Pick one to make this a sub-category."}
          </p>
        </div>
        <div>
          <label className={labelCls} htmlFor="cat-slug">URL slug</label>
          <input id="cat-slug" value={slug} onChange={(e) => setSlug(e.target.value)} maxLength={170} className={field} placeholder="Made from the name when empty" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls} htmlFor="cat-order">Order</label>
            <input id="cat-order" type="number" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className={field} />
          </div>
          <label className="mt-7 inline-flex items-center gap-2 font-sans text-[14px] text-fg">
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="h-4 w-4" />
            Show on website
          </label>
        </div>

        <div className="lg:col-span-2">
          <span className={labelCls}>Description</span>
          <BlogEditor compact value={description} onChange={setDescription} placeholder="Intro text for the category page (optional)" />
        </div>

        <div className="lg:col-span-2">
          <span className={labelCls}>Image</span>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <ImageUploadButton label="Upload from computer" kind="category" onUploaded={setImage} className="shrink-0" />
            <input type="url" value={image} onChange={(e) => setImage(e.target.value)} placeholder="…or paste an image address (https://)" className={field} />
          </div>
          {image.trim() && (
            // eslint-disable-next-line @next/next/no-img-element -- preview of a remote upload
            <img src={image} alt="Category image preview" className="mt-3 h-[100px] w-[150px] rounded-[8px] border border-line object-cover" />
          )}
        </div>

        <div>
          <label className={labelCls} htmlFor="cat-mt">SEO title</label>
          <input id="cat-mt" value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} maxLength={200} className={field} placeholder="Automatic when empty" />
        </div>
        <div>
          <label className={labelCls} htmlFor="cat-md">SEO description</label>
          <input id="cat-md" value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)} maxLength={400} className={field} placeholder="Automatic when empty" />
        </div>
      </div>

      {formError && <Notice kind="error">{formError}</Notice>}

      <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-line pt-6">
        <button type="button" onClick={onCancel} disabled={saving} className="btn btn-secondary">
          Cancel
        </button>
        <button type="submit" disabled={saving} className="btn btn-primary inline-flex items-center gap-2">
          {saving && <Loader2 size={16} className="animate-spin" />}
          {category ? "Save Category" : "Add Category"}
        </button>
      </div>
    </form>
  );
}
