"use client";

import React, { useState } from "react";
import { Eye, Sliders } from "lucide-react";
import { StorefrontPreviewFrame } from "@/components/preview/StorefrontPreviewFrame";
import { CustomizationPanel } from "@/components/studio/CustomizationPanel";
import { StudioTopBar } from "@/components/studio/StudioTopBar";
import { ThemeCustomizerProvider } from "@/state/ThemeCustomizerContext";

type MobileWorkspacePane = "editor" | "preview";

export default function ThemeEditorPage() {
  const [mobilePane, setMobilePane] = useState<MobileWorkspacePane>("editor");

  return (
    <ThemeCustomizerProvider>
      <div className="flex h-dvh w-full flex-col overflow-hidden bg-slate-100">
        <StudioTopBar />

        <div className="flex min-h-0 flex-1 overflow-hidden">
          <div
            className={`h-full w-full shrink-0 border-r border-slate-200 bg-white lg:flex lg:w-[380px] xl:w-[400px] ${
              mobilePane === "editor" ? "flex" : "hidden"
            }`}
          >
            <CustomizationPanel />
          </div>

          <div
            className={`h-full min-w-0 flex-1 lg:flex ${
              mobilePane === "preview" ? "flex" : "hidden"
            }`}
          >
            <StorefrontPreviewFrame />
          </div>
        </div>

        <div className="grid shrink-0 grid-cols-2 border-t border-slate-200 bg-white p-1.5 lg:hidden">
          <button
            type="button"
            onClick={() => setMobilePane("editor")}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-colors ${
              mobilePane === "editor"
                ? "bg-indigo-50 text-indigo-600"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Sliders className="h-3.5 w-3.5" />
            Customize
          </button>

          <button
            type="button"
            onClick={() => setMobilePane("preview")}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-colors ${
              mobilePane === "preview"
                ? "bg-indigo-50 text-indigo-600"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Live Preview
          </button>
        </div>
      </div>
    </ThemeCustomizerProvider>
  );
}
