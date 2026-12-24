import { useRef, useState } from "react";
import { Upload, X } from "lucide-react";
import { apiUrl } from "../../config/api";
import { FONT_OPTIONS } from "../../data/portfolioData";

export function FieldLabel({ children, hint }) {
  return (
    <div className="mb-1.5 flex items-center justify-between gap-2">
      <label className="text-xs font-medium uppercase tracking-wider text-neutral-400">
        {children}
      </label>
      {hint && <span className="text-[11px] text-neutral-500">{hint}</span>}
    </div>
  );
}

export function TextInput({ label, hint, className = "", ...props }) {
  return (
    <div className={className}>
      {label && <FieldLabel hint={hint}>{label}</FieldLabel>}
      <input
        className="w-full rounded-xl bg-black/50 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#9ad872]/60 focus:ring-2 focus:ring-[#9ad872]/15 transition"
        {...props}
      />
    </div>
  );
}

export function TextArea({ label, hint, rows = 3, className = "", ...props }) {
  return (
    <div className={className}>
      {label && <FieldLabel hint={hint}>{label}</FieldLabel>}
      <textarea
        rows={rows}
        className="w-full rounded-xl bg-black/50 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#9ad872]/60 focus:ring-2 focus:ring-[#9ad872]/15 transition resize-y"
        {...props}
      />
    </div>
  );
}

export function ColorField({ label, value, onChange }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="flex items-center gap-2.5 rounded-xl bg-black/50 border border-white/10 px-3 py-2">
        <input
          type="color"
          value={value || "#000000"}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded-lg border-0 bg-transparent cursor-pointer shrink-0"
        />
        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-sm font-mono text-white focus:outline-none"
        />
      </div>
    </div>
  );
}

export function FontSelect({ label, value, onChange }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <select
        value={value || "font2"}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-black/50 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#9ad872]/60 focus:ring-2 focus:ring-[#9ad872]/15 transition"
      >
        {FONT_OPTIONS.map((font) => (
          <option key={font.value} value={font.value} className="bg-[#121212]">
            {font.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function FileUploadField({
  label,
  value,
  previewSrc,
  onChange,
  token,
  accept = "image/*",
  isPdf = false,
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (file) => {
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(apiUrl("/api/upload"), {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");
      onChange(data.url);
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2.5">
      <FieldLabel hint="Paste URL or upload file">{label}</FieldLabel>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={value || ""}
          placeholder={isPdf ? "/resume.pdf or https://..." : "Leave empty for default bundled photo, or paste URL"}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 rounded-xl bg-black/50 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#9ad872]/60"
        />
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => handleUpload(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-sm text-white transition cursor-pointer shrink-0 disabled:opacity-60"
        >
          <Upload className="w-4 h-4 text-[#9ad872]" />
          {uploading ? "Uploading..." : isPdf ? "Upload PDF" : "Upload Photo"}
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            title="Clear custom value"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-red-500/20 hover:text-red-300 px-3 py-2.5 text-neutral-400 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
      {!isPdf && previewSrc && (
        <div className="rounded-xl border border-white/10 bg-black/40 p-2 inline-block">
          <img
            src={previewSrc}
            alt="Preview"
            className="h-24 w-auto max-w-[220px] rounded-lg object-cover"
          />
        </div>
      )}
    </div>
  );
}
