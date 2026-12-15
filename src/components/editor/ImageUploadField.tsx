"use client";

import React, { useRef, useState } from "react";
import { AlertCircle, Image as ImageIcon, Upload, X } from "lucide-react";
import { validateImageFile } from "@/lib/validators";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  description?: string;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  description,
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [previewFailed, setPreviewFailed] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      setError(validation.error ?? "Invalid image file.");
      event.target.value = "";
      return;
    }

    setError(null);
    setPreviewFailed(false);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };
    reader.onerror = () => {
      setError("Failed to read the selected file.");
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handleUrlChange = (nextUrl: string) => {
    setError(null);
    setPreviewFailed(false);
    onChange(nextUrl);
  };

  const handleClear = () => {
    setError(null);
    setPreviewFailed(false);
    onChange("");
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-slate-700">{label}</label>
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 text-xs text-slate-400 transition-colors hover:text-rose-600"
          >
            <X className="h-3 w-3" />
            Clear
          </button>
        )}
      </div>

      <div className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-lg border border-dashed border-slate-300 bg-slate-50">
        {value && !previewFailed ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt={label}
              onError={() => setPreviewFailed(true)}
              className="h-full w-full object-contain p-2"
            />
          </>
        ) : (
          <div className="flex flex-col items-center gap-1 text-slate-400">
            <ImageIcon className="h-6 w-6" />
            <span className="text-xs">No image selected</span>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/svg+xml"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-50"
        >
          <Upload className="h-3.5 w-3.5 text-indigo-600" />
          Upload
        </button>

        <input
          type="text"
          value={value.startsWith("data:") ? "" : value}
          onChange={(e) => handleUrlChange(e.target.value)}
          placeholder={
            value.startsWith("data:")
              ? "Uploaded local image"
              : "Or paste image URL..."
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
        />
      </div>

      {error && (
        <p className="flex items-center gap-1.5 text-xs text-rose-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}

      {description && !error && (
        <p className="text-[11px] leading-relaxed text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}
