"use client";

import React from "react";
import {
  PanelBottom,
  PanelTop,
  ShoppingBag,
  Sliders,
  Sparkles,
} from "lucide-react";
import { FieldRenderer } from "@/components/editor/FieldRenderer";
import { EDITOR_TAB_SCHEMAS } from "@/config/formSchemas";
import { useThemeCustomizer } from "@/state/ThemeCustomizerContext";
import { EditorTabId, StorefrontSectionId } from "@/types/theme";

const TAB_ICONS: Record<
  EditorTabId,
  React.ComponentType<{ className?: string }>
> = {
  general: Sliders,
  header: PanelTop,
  hero: Sparkles,
  featuredProducts: ShoppingBag,
  footer: PanelBottom,
};

export function CustomizationPanel() {
  const {
    theme,
    activeTab,
    setActiveTab,
    updateGeneral,
    updateHeader,
    updateHero,
    updateFeaturedProducts,
    updateFooter,
    reorderSections,
  } = useThemeCustomizer();

  const currentTabSchema =
    EDITOR_TAB_SCHEMAS.find((tab) => tab.id === activeTab) ??
    EDITOR_TAB_SCHEMAS[0];

  const sectionData = theme[currentTabSchema.id] as unknown as Record<
    string,
    unknown
  >;

  const getFieldValue = (fieldKey: string): unknown => {
    if (currentTabSchema.id === "general" && fieldKey === "sectionOrder") {
      return theme.sectionOrder;
    }
    return sectionData[fieldKey];
  };

  const handleFieldChange = (fieldKey: string, nextValue: unknown) => {
    switch (currentTabSchema.id) {
      case "general":
        if (fieldKey === "sectionOrder") {
          reorderSections(nextValue as StorefrontSectionId[]);
        } else {
          updateGeneral({ [fieldKey]: nextValue });
        }
        break;
      case "header":
        updateHeader({ [fieldKey]: nextValue });
        break;
      case "hero":
        updateHero({ [fieldKey]: nextValue });
        break;
      case "featuredProducts":
        updateFeaturedProducts({ [fieldKey]: nextValue });
        break;
      case "footer":
        updateFooter({ [fieldKey]: nextValue });
        break;
    }
  };

  const visibleFields = currentTabSchema.fields.filter((field) => {
    if (!field.visibleWhen) return true;
    return getFieldValue(field.visibleWhen.field) === field.visibleWhen.equals;
  });

  return (
    <aside className="flex h-full w-full flex-col bg-white">
      <nav
        aria-label="Theme customization sections"
        className="grid shrink-0 grid-cols-5 border-b border-slate-200 bg-slate-50/70 px-1.5 pt-2"
      >
        {EDITOR_TAB_SCHEMAS.map((tab) => {
          const Icon = TAB_ICONS[tab.id];
          const isActive = tab.id === currentTabSchema.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 border-b-2 px-1 py-2 text-[11px] font-medium transition-colors ${
                isActive
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="border-b border-slate-100 px-5 py-3.5">
        <h2 className="text-sm font-semibold text-slate-900">
          {currentTabSchema.label} Settings
        </h2>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
          {currentTabSchema.description}
        </p>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
        {visibleFields.map((field) => (
          <FieldRenderer
            key={`${currentTabSchema.id}-${field.key}`}
            field={field}
            value={getFieldValue(field.key)}
            onChange={(nextValue) => handleFieldChange(field.key, nextValue)}
            maxProductCount={theme.featuredProducts.productCount}
          />
        ))}
      </div>
    </aside>
  );
}
