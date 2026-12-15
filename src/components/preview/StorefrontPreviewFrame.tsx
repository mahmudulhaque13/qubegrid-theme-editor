"use client";

import React from "react";
import { Lock } from "lucide-react";
import { StorefrontFeaturedProducts } from "@/components/preview/StorefrontFeaturedProducts";
import { StorefrontFooter } from "@/components/preview/StorefrontFooter";
import { StorefrontHeader } from "@/components/preview/StorefrontHeader";
import { StorefrontHero } from "@/components/preview/StorefrontHero";
import { useThemeCustomizer } from "@/state/ThemeCustomizerContext";
import { FontFamily, StorefrontSectionId } from "@/types/theme";

const FONT_CSS_MAP: Record<FontFamily, string> = {
  inter: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
  poppins: "var(--font-poppins), ui-sans-serif, system-ui, sans-serif",
  playfair: "var(--font-playfair), ui-serif, Georgia, serif",
  "roboto-mono": "var(--font-roboto-mono), ui-monospace, monospace",
};

export function StorefrontPreviewFrame() {
  const { theme, previewMode } = useThemeCustomizer();
  const isMobile = previewMode === "mobile";

  const storeSlug =
    theme.general.storeName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "store";

  const renderSection = (sectionId: StorefrontSectionId) => {
    switch (sectionId) {
      case "hero":
        return (
          <StorefrontHero
            key="hero"
            general={theme.general}
            hero={theme.hero}
            previewMode={previewMode}
          />
        );
      case "featuredProducts":
        return (
          <StorefrontFeaturedProducts
            key="featuredProducts"
            general={theme.general}
            featuredProducts={theme.featuredProducts}
            previewMode={previewMode}
          />
        );
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-center overflow-y-auto bg-slate-100/90 p-4 sm:p-6">
      <div
        className={`flex w-full flex-col overflow-hidden rounded-xl border border-slate-300/80 bg-white shadow-lg transition-all duration-300 ${
          isMobile
            ? "max-w-[390px] rounded-[28px] border-4 border-slate-800"
            : "max-w-6xl"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>

          <div className="mx-3 flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-slate-500">
            <Lock className="h-3 w-3 shrink-0 text-emerald-600" />
            <span className="truncate">{storeSlug}.qubegrid.store</span>
          </div>

          <span className="shrink-0 rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 uppercase">
            {previewMode}
          </span>
        </div>

        <div
          style={{ fontFamily: FONT_CSS_MAP[theme.general.fontFamily] }}
          className="flex min-h-[640px] flex-1 flex-col bg-white text-slate-900"
        >
          <StorefrontHeader
            general={theme.general}
            header={theme.header}
            previewMode={previewMode}
          />

          <main className="flex-1">
            {theme.sectionOrder.map((sectionId) => renderSection(sectionId))}
          </main>

          <StorefrontFooter
            general={theme.general}
            header={theme.header}
            footer={theme.footer}
            previewMode={previewMode}
          />
        </div>
      </div>
    </div>
  );
}
