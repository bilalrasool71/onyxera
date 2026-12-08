"use client";

import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import {
  Bold,
  ImagePlus,
  Table as TableIcon,
  Italic,
  Link2,
  Link2Off,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Underline as UnderlineIcon,
  Undo2,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { ImageUploadButton } from "@/components/blog/ImageUploadButton";
import { services } from "@/lib/data/services";

/* H1 is the post title, so the body starts at H2. The backend keeps h2–h4. */
const HEADING_LEVELS = [2, 3, 4] as const;
type Level = (typeof HEADING_LEVELS)[number];

/* Pages offered in the link box, so internal links are one click. */
const INTERNAL_PAGES = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Platforms", href: "/platforms" },
  { label: "Our Portfolio", href: "/our-portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
  ...services.map((s) => ({ label: `Service: ${s.name}`, href: `/services/${s.slug}` })),
];

export type InternalLink = { label: string; href: string };

const isExternal = (href: string) => /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?onyxeratech\.com/i.test(href);

/** Rich text for blog posts and FAQ answers. Hands back HTML; an empty editor reports "". */
export function BlogEditor({
  value,
  onChange,
  placeholder,
  compact = false,
  extraLinks = [],
}: {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  /** Smaller box and toolbar, for FAQ answers. */
  compact?: boolean;
  /** Other posts, offered as internal links. */
  extraLinks?: InternalLink[];
}) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [...HEADING_LEVELS] },
        code: false,
        codeBlock: false,
        // No default rel: internal links must stay followable for SEO. The backend adds
        // rel="noopener noreferrer" to links that open in a new tab.
        link: { openOnClick: false, autolink: true, defaultProtocol: "https", HTMLAttributes: { rel: null, target: null } },
      }),
      Image.configure({ inline: false }),
      // Tables: loaded in every editor so a table in saved content is never dropped;
      // the insert button is only on the full editor.
      TableKit.configure({ table: { resizable: false } }),
    ],
    content: value,
    immediatelyRender: false,
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
    editorProps: {
      attributes: {
        class:
          `${compact ? "min-h-[110px]" : "min-h-[320px]"} px-4 py-3 font-sans text-[15px] leading-relaxed text-fg outline-none ` +
          "[&_h2]:mb-2 [&_h2]:mt-5 [&_h2]:font-sans [&_h2]:text-[22px] [&_h2]:font-semibold [&_h2]:text-fg " +
          "[&_h3]:mb-1.5 [&_h3]:mt-4 [&_h3]:font-sans [&_h3]:text-[18px] [&_h3]:font-semibold [&_h3]:text-fg " +
          "[&_h4]:mb-1.5 [&_h4]:mt-3 [&_h4]:font-sans [&_h4]:text-[16px] [&_h4]:font-semibold [&_h4]:text-fg " +
          "[&_p]:my-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-6 " +
          "[&_blockquote]:my-3 [&_blockquote]:border-l-4 [&_blockquote]:border-accent [&_blockquote]:pl-4 [&_blockquote]:italic " +
          "[&_a]:text-accent [&_a]:underline [&_hr]:my-5 [&_hr]:border-line-strong [&_img]:my-3 [&_img]:max-w-full [&_img]:rounded-lg " +
          "[&_img.ProseMirror-selectednode]:outline [&_img.ProseMirror-selectednode]:outline-2 [&_img.ProseMirror-selectednode]:outline-accent " +
          "[&_table]:my-4 [&_table]:w-full [&_table]:border-collapse [&_table]:text-[14px] " +
          "[&_th]:border [&_th]:border-line-strong [&_th]:bg-glass [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:align-top " +
          "[&_td]:border [&_td]:border-line-strong [&_td]:px-3 [&_td]:py-2 [&_td]:align-top [&_th_p]:my-0 [&_td_p]:my-0 " +
          "[&_.selectedCell]:bg-[#e0f2fe]",
      },
    },
  });

  return (
    <div className="overflow-hidden rounded-[6px] border border-line-strong bg-surface transition focus-within:border-accent">
      {editor && <Toolbar editor={editor} compact={compact} extraLinks={extraLinks} />}
      <div className="relative">
        {editor?.isEmpty && placeholder && (
          <p className="pointer-events-none absolute left-4 top-3 font-sans text-[15px] text-[#9aa1a9]">{placeholder}</p>
        )}
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}

function Toolbar({ editor, compact, extraLinks }: { editor: Editor; compact: boolean; extraLinks: InternalLink[] }) {
  const [panel, setPanel] = useState<"link" | "image" | null>(null);
  const [url, setUrl] = useState("");
  const [newTab, setNewTab] = useState(false);
  const [linkText, setLinkText] = useState("");
  const [alt, setAlt] = useState("");
  const [panelError, setPanelError] = useState("");

  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      heading: HEADING_LEVELS.find((level) => e.isActive("heading", { level })) ?? 0,
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      strike: e.isActive("strike"),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      inTable: e.isActive("table"),
      link: e.isActive("link"),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });

  function openLink() {
    const attrs = editor.getAttributes("link");
    const href = (attrs.href as string | undefined) ?? "";
    setUrl(href);
    setNewTab(attrs.target === "_blank" || (!href ? false : isExternal(href)));
    setLinkText("");
    setPanelError("");
    setPanel("link");
  }

  function applyLink(href = url) {
    const value = href.trim();
    const chain = editor.chain().focus().extendMarkRange("link");
    if (!value) {
      chain.unsetLink().run();
      setPanel(null);
      return;
    }
    if (!/^(https?:\/\/|\/|mailto:|tel:)/i.test(value)) {
      setPanelError("Start with https:// for other websites, or / for a page on this site (e.g. /services).");
      return;
    }
    const external = isExternal(value);
    const target = newTab || external ? "_blank" : null;
    // With nothing selected, insert the link with its own text (descriptive text is better for SEO).
    if (editor.state.selection.empty && !state.link) {
      const text = linkText.trim() || value;
      editor
        .chain()
        .focus()
        .insertContent([
          { type: "text", text, marks: [{ type: "link", attrs: { href: value, target } }] },
          { type: "text", text: " " },
        ])
        .run();
    } else {
      chain.setLink({ href: value, target }).run();
    }
    setPanel(null);
  }

  function openImage() {
    setUrl("");
    setAlt("");
    setPanelError("");
    setPanel("image");
  }

  function applyImage() {
    const src = url.trim();
    if (!/^https:\/\//i.test(src)) {
      setPanelError("The image address must start with https://");
      return;
    }
    if (!alt.trim()) {
      setPanelError("Please describe the image (alt text) — it helps SEO and screen readers.");
      return;
    }
    editor.chain().focus().setImage({ src, alt: alt.trim() }).run();
    setPanel(null);
  }

  const setBlock = (level: number) => {
    const chain = editor.chain().focus();
    if (level) chain.setHeading({ level: level as Level }).run();
    else chain.setParagraph().run();
  };

  const links = [...INTERNAL_PAGES, ...extraLinks];

  return (
    <>
      <div className="flex flex-wrap items-center gap-1 border-b border-line bg-glass px-2 py-1.5">
        {/* FAQ answers get no headings: on the backend a heading starts the next question. */}
        {!compact && (<>
        <select
          aria-label="Paragraph or heading"
          title="Paragraph or heading"
          value={state.heading}
          onChange={(e) => setBlock(Number(e.target.value))}
          className="h-8 cursor-pointer rounded-[6px] border border-line-strong bg-surface px-2 font-sans text-[13px] font-semibold text-fg outline-none focus:border-accent"
        >
          <option value={0}>Paragraph</option>
          {HEADING_LEVELS.map((level) => (
            <option key={level} value={level}>
              Heading {level}
            </option>
          ))}
        </select>
        <Divider />
        </>)}
        <Tool label="Bold (Ctrl+B)" active={state.bold} onClick={() => editor.chain().focus().toggleBold().run()}>
          <Bold className="h-4 w-4" />
        </Tool>
        <Tool label="Italic (Ctrl+I)" active={state.italic} onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Italic className="h-4 w-4" />
        </Tool>
        <Tool label="Underline (Ctrl+U)" active={state.underline} onClick={() => editor.chain().focus().toggleUnderline().run()}>
          <UnderlineIcon className="h-4 w-4" />
        </Tool>
        <Tool label="Strikethrough" active={state.strike} onClick={() => editor.chain().focus().toggleStrike().run()}>
          <Strikethrough className="h-4 w-4" />
        </Tool>
        <Divider />
        <Tool label="Bullet list" active={state.bullet} onClick={() => editor.chain().focus().toggleBulletList().run()}>
          <List className="h-4 w-4" />
        </Tool>
        <Tool label="Numbered list" active={state.ordered} onClick={() => editor.chain().focus().toggleOrderedList().run()}>
          <ListOrdered className="h-4 w-4" />
        </Tool>
        <Tool label="Quote" active={state.quote} onClick={() => editor.chain().focus().toggleBlockquote().run()}>
          <Quote className="h-4 w-4" />
        </Tool>
        {!compact && (
          <Tool label="Divider line" onClick={() => editor.chain().focus().setHorizontalRule().run()}>
            <Minus className="h-4 w-4" />
          </Tool>
        )}
        <Divider />
        <Tool label="Add link (internal or external)" active={state.link || panel === "link"} onClick={openLink}>
          <Link2 className="h-4 w-4" />
        </Tool>
        <Tool
          label="Remove link"
          disabled={!state.link}
          onClick={() => editor.chain().focus().extendMarkRange("link").unsetLink().run()}
        >
          <Link2Off className="h-4 w-4" />
        </Tool>
        {!compact && (
          <Tool label="Add image" active={panel === "image"} onClick={openImage}>
            <ImagePlus className="h-4 w-4" />
          </Tool>
        )}
        {!compact && (
          <Tool
            label="Insert table (3 × 3 with a header row)"
            active={state.inTable}
            onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
          >
            <TableIcon className="h-4 w-4" />
          </Tool>
        )}
        <Divider />
        <Tool label="Clear formatting" onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}>
          <RemoveFormatting className="h-4 w-4" />
        </Tool>
        <Tool label="Undo (Ctrl+Z)" disabled={!state.canUndo} onClick={() => editor.chain().focus().undo().run()}>
          <Undo2 className="h-4 w-4" />
        </Tool>
        <Tool label="Redo (Ctrl+Y)" disabled={!state.canRedo} onClick={() => editor.chain().focus().redo().run()}>
          <Redo2 className="h-4 w-4" />
        </Tool>
      </div>

      {state.inTable && (
        <div className="flex flex-wrap items-center gap-1.5 border-b border-line bg-glass px-3 py-2 font-sans text-[12px]">
          <span className="mr-1 font-semibold text-fg">Table:</span>
          {[
            ["+ Row", () => editor.chain().focus().addRowAfter().run()],
            ["+ Column", () => editor.chain().focus().addColumnAfter().run()],
            ["− Row", () => editor.chain().focus().deleteRow().run()],
            ["− Column", () => editor.chain().focus().deleteColumn().run()],
            ["Header row on/off", () => editor.chain().focus().toggleHeaderRow().run()],
            ["Delete table", () => editor.chain().focus().deleteTable().run()],
          ].map(([label, run]) => (
            <button
              key={label as string}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={run as () => void}
              className={`rounded-[6px] border px-2.5 py-1 transition ${
                label === "Delete table"
                  ? "border-[#fecaca] bg-surface text-[#b91c1c] hover:bg-[#fef2f2]"
                  : "border-line-strong bg-surface text-fg hover:border-accent hover:text-accent"
              }`}
            >
              {label as string}
            </button>
          ))}
        </div>
      )}

      {panel === "link" && (
        <div className="flex flex-col gap-2 border-b border-line bg-glass px-3 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <input
              autoFocus
              type="text"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setPanelError("");
                if (isExternal(e.target.value)) setNewTab(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  applyLink();
                }
                if (e.key === "Escape") setPanel(null);
              }}
              placeholder="https://other-site.com  or  /services"
              className="min-w-[14rem] flex-1 rounded-[6px] border border-line-strong bg-surface px-3 py-2 font-sans text-[14px] text-fg outline-none focus:border-accent"
            />
            <select
              aria-label="Link to a page on this site"
              value=""
              onChange={(e) => {
                if (!e.target.value) return;
                setUrl(e.target.value);
                setNewTab(false);
                setPanelError("");
                const picked = links.find((l) => l.href === e.target.value);
                if (picked && !linkText.trim()) setLinkText(picked.label.replace(/^Blog: /, ""));
              }}
              className="h-[38px] max-w-[14rem] rounded-[6px] border border-line-strong bg-surface px-2 font-sans text-[13px] text-fg outline-none focus:border-accent"
            >
              <option value="">Internal page…</option>
              {links.map((l) => (
                <option key={l.href} value={l.href}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2 font-sans text-[13px] text-fg">
              <input type="checkbox" checked={newTab} onChange={(e) => setNewTab(e.target.checked)} />
              Open in a new tab {isExternal(url) && <span className="text-fg-faint">(external links always do)</span>}
            </label>
            <div className="flex gap-2">
              <button type="button" onClick={() => applyLink()} className="rounded-full bg-accent px-4 py-1.5 font-sans text-[12px] font-semibold uppercase text-white hover:bg-accent">
                Apply
              </button>
              <button type="button" onClick={() => setPanel(null)} className="rounded-full border border-line-strong bg-surface px-4 py-1.5 font-sans text-[12px] font-semibold uppercase text-fg hover:border-accent">
                Cancel
              </button>
            </div>
          </div>
          {panelError && <p className="font-sans text-[13px] text-[#b91c1c]">{panelError}</p>}
          {editor.state.selection.empty && !state.link && (
            <input
              type="text"
              value={linkText}
              onChange={(e) => setLinkText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  applyLink();
                }
              }}
              placeholder="Link text, e.g. our SEO services (or select text in the post first)"
              className="rounded-[6px] border border-line-strong bg-surface px-3 py-2 font-sans text-[14px] text-fg outline-none focus:border-accent"
            />
          )}
        </div>
      )}

      {panel === "image" && (
        <div className="flex flex-col gap-2 border-b border-line bg-glass px-3 py-3">
          <ImageUploadButton
            label="Upload from computer"
            className="self-start"
            onUploaded={(src) => {
              setUrl(src);
              setPanelError("");
            }}
          />
          <input
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setPanelError("");
            }}
            placeholder="…or paste an image address (https://)"
            className="rounded-[6px] border border-line-strong bg-surface px-3 py-2 font-sans text-[14px] text-fg outline-none focus:border-accent"
          />
          <input
            type="text"
            value={alt}
            onChange={(e) => {
              setAlt(e.target.value);
              setPanelError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                applyImage();
              }
            }}
            placeholder="Describe the image (alt text)"
            className="rounded-[6px] border border-line-strong bg-surface px-3 py-2 font-sans text-[14px] text-fg outline-none focus:border-accent"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={applyImage} className="rounded-full bg-accent px-4 py-1.5 font-sans text-[12px] font-semibold uppercase text-white hover:bg-accent">
              Insert
            </button>
            <button type="button" onClick={() => setPanel(null)} className="rounded-full border border-line-strong bg-surface px-4 py-1.5 font-sans text-[12px] font-semibold uppercase text-fg hover:border-accent">
              Cancel
            </button>
          </div>
          {panelError && <p className="font-sans text-[13px] text-[#b91c1c]">{panelError}</p>}
        </div>
      )}
    </>
  );
}

function Tool({
  label,
  active,
  disabled,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`grid h-8 w-8 place-items-center rounded-[6px] transition disabled:cursor-not-allowed disabled:opacity-35 ${
        active ? "bg-accent text-navy-900" : "text-fg hover:bg-surface hover:text-accent"
      }`}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="mx-1 h-5 w-px bg-line-strong" />;
}
