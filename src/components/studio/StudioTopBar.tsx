"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  Download,
  Monitor,
  Palette,
  Redo2,
  RotateCcw,
  Smartphone,
  Undo2,
  Upload,
} from "lucide-react";
import { useThemeCustomizer } from "@/state/ThemeCustomizerContext";

export function StudioTopBar() {
  const {
    theme,
    previewMode,
    setPreviewMode,
    canUndo,
    canRedo,
    undo,
    redo,
    resetTheme,
    importTheme,
  } = useThemeCustomizer();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!confirmReset) return;
    const timer = window.setTimeout(() => setConfirmReset(false), 4000);
    return () => window.clearTimeout(timer);
  }, [confirmReset]);

  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => setStatusMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  const handleExportJson = () => {
    const jsonString = JSON.stringify(theme, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "qubegrid-theme.json";
    anchor.click();

    URL.revokeObjectURL(url);
    setStatusMessage({ type: "success", text: "Theme exported" });
  };

  const handleImportFile = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      const result = importTheme(parsed);

      if (result.success) {
        setStatusMessage({ type: "success", text: "Theme imported" });
      } else {
        setStatusMessage({
          type: "error",
          text: result.error ?? "Invalid theme file",
        });
      }
    } catch {
      setStatusMessage({ type: "error", text: "Invalid JSON file" });
    } finally {
      event.target.value = "";
    }
  };

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    resetTheme();
    setConfirmReset(false);
    setStatusMessage({ type: "success", text: "Reset to default" });
  };

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-1.5 border-b border-slate-200 bg-white px-2.5 sm:gap-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
          <Palette className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-sm font-bold tracking-tight text-slate-900">
            <span className="sm:hidden">QubeGrid</span>
            <span className="hidden sm:inline">QubeGrid Theme Editor</span>
          </h1>
          <p className="hidden text-[11px] text-slate-400 sm:block">
            Changes saved automatically
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5">
        <button
          type="button"
          onClick={() => setPreviewMode("desktop")}
          aria-label="Desktop preview"
          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition-colors sm:px-2.5 ${
            previewMode === "desktop"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Monitor className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Desktop</span>
        </button>

        <button
          type="button"
          onClick={() => setPreviewMode("mobile")}
          aria-label="Mobile preview"
          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition-colors sm:px-2.5 ${
            previewMode === "mobile"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Smartphone className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Mobile</span>
        </button>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        {statusMessage && (
          <span
            className={`hidden items-center gap-1 rounded-md px-2 py-1 text-xs font-medium lg:inline-flex ${
              statusMessage.type === "success"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-700"
            }`}
          >
            {statusMessage.type === "success" ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <AlertCircle className="h-3.5 w-3.5" />
            )}
            {statusMessage.text}
          </span>
        )}

        <div className="flex items-center rounded-lg border border-slate-200 bg-white">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            aria-label="Undo"
            className="rounded-l-lg p-1.5 text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Undo2 className="h-4 w-4" />
          </button>
          <div className="h-4 w-px bg-slate-200" />
          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            title="Redo (Ctrl+Y)"
            aria-label="Redo"
            className="rounded-r-lg p-1.5 text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Redo2 className="h-4 w-4" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          onChange={handleImportFile}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title="Import theme JSON"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:px-2.5"
        >
          <Download className="h-3.5 w-3.5 text-slate-500" />
          <span className="hidden sm:inline">Import</span>
        </button>

        <button
          type="button"
          onClick={handleExportJson}
          title="Export theme JSON"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:px-2.5"
        >
          <Upload className="h-3.5 w-3.5 text-slate-500" />
          <span className="hidden sm:inline">Export</span>
        </button>

        <button
          type="button"
          onClick={handleResetClick}
          title="Reset theme to defaults"
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors sm:px-2.5 ${
            confirmReset
              ? "border-rose-600 bg-rose-600 text-white hover:bg-rose-700"
              : "border-slate-200 bg-white text-slate-700 hover:bg-rose-50 hover:text-rose-600"
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">
            {confirmReset ? "Confirm?" : "Reset"}
          </span>
        </button>
      </div>
    </header>
  );
}
