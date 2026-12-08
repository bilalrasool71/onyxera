"use client";

import { useRef, useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { uploadBlogImage, type UploadKind } from "@/lib/upload";

/** "Upload from computer" — uploads the picked image (saved as WebP under 100 KB) and hands back its URL. */
export function ImageUploadButton({
  onUploaded,
  label = "Upload image",
  className = "",
  kind = "blog",
}: {
  onUploaded: (url: string) => void;
  label?: string;
  className?: string;
  kind?: UploadKind;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onPick(file: File | undefined) {
    if (!file) return;
    setError("");
    setBusy(true);
    try {
      onUploaded(await uploadBlogImage(file, kind));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <span className="inline-flex flex-col gap-1">
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => onPick(e.target.files?.[0])}
      />
      <button
        type="button"
        disabled={busy}
        onClick={() => input.current?.click()}
        className={`inline-flex items-center justify-center gap-2 rounded-[6px] border border-accent bg-surface px-4 py-2.5 font-sans text-[13px] font-semibold text-accent transition hover:bg-accent hover:text-navy-900 disabled:opacity-60 ${className}`}
      >
        {busy ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
        {busy ? "Uploading…" : label}
      </button>
      {error && <span className="font-sans text-[13px] text-[#b91c1c]">{error}</span>}
    </span>
  );
}
