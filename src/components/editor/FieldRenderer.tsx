"use client";

import React, { useState } from "react";
import { ImageUploadField } from "@/components/editor/ImageUploadField";
import { NavLinksEditor } from "@/components/editor/NavLinksEditor";
import { ProductPickerField } from "@/components/editor/ProductPickerField";
import { SectionOrderControl } from "@/components/editor/SectionOrderControl";
import { SocialLinksEditor } from "@/components/editor/SocialLinksEditor";
import { FormFieldSchema } from "@/config/formSchemas";
import { isValidHexColor } from "@/lib/validators";
import { NavigationLink, SocialLink, StorefrontSectionId } from "@/types/theme";

interface FieldRendererProps {
  field: FormFieldSchema;
  value: unknown;
  onChange: (value: unknown) => void;
  maxProductCount?: number;
}

interface ColorFieldControlProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  description?: string;
}

function ColorFieldControl({
  label,
  value,
  onChange,
  description,
}: ColorFieldControlProps) {
  const [draft, setDraft] = useState(value);
  const [isEditing, setIsEditing] = useState(false);

  const displayedText = isEditing ? draft : value;
  const pickerColor = isValidHexColor(value) ? value : "#000000";

  const handleTextChange = (next: string) => {
    setDraft(next);
    if (isValidHexColor(next)) {
      onChange(next);
    }
  };

  const handlePickerChange = (next: string) => {
    setDraft(next);
    onChange(next);
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-slate-700">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={pickerColor}
          onChange={(e) => handlePickerChange(e.target.value)}
          aria-label={`${label} color picker`}
          className="h-9 w-11 shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
        />
        <input
          type="text"
          value={displayedText}
          onFocus={() => {
            setDraft(value);
            setIsEditing(true);
          }}
          onBlur={() => setIsEditing(false)}
          onChange={(e) => handleTextChange(e.target.value)}
          placeholder="#000000"
          maxLength={7}
          className={`w-full rounded-lg border bg-white px-3 py-2 font-mono text-xs text-slate-800 uppercase focus:ring-2 focus:outline-none ${
            isValidHexColor(displayedText)
              ? "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20"
              : "border-rose-300 focus:border-rose-500 focus:ring-rose-500/20"
          }`}
        />
      </div>
      {description && (
        <p className="text-[11px] leading-relaxed text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

export function FieldRenderer({
  field,
  value,
  onChange,
  maxProductCount = 4,
}: FieldRendererProps) {
  switch (field.type) {
    case "text": {
      const textValue = typeof value === "string" ? value : "";
      return (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-slate-700">
              {field.label}
            </label>
            {field.maxLength && (
              <span className="text-[11px] text-slate-400">
                {textValue.length}/{field.maxLength}
              </span>
            )}
          </div>
          <input
            type="text"
            value={textValue}
            maxLength={field.maxLength}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
          {field.description && (
            <p className="text-[11px] leading-relaxed text-slate-500">
              {field.description}
            </p>
          )}
        </div>
      );
    }

    case "textarea": {
      const textValue = typeof value === "string" ? value : "";
      return (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-slate-700">
              {field.label}
            </label>
            {field.maxLength && (
              <span className="text-[11px] text-slate-400">
                {textValue.length}/{field.maxLength}
              </span>
            )}
          </div>
          <textarea
            rows={3}
            value={textValue}
            maxLength={field.maxLength}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
            className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
          {field.description && (
            <p className="text-[11px] leading-relaxed text-slate-500">
              {field.description}
            </p>
          )}
        </div>
      );
    }

    case "color": {
      const colorValue = typeof value === "string" ? value : "#000000";
      return (
        <ColorFieldControl
          label={field.label}
          value={colorValue}
          onChange={onChange}
          description={field.description}
        />
      );
    }

    case "select": {
      const selectValue = typeof value === "string" ? value : "";
      return (
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-slate-700">
            {field.label}
          </label>
          <select
            value={selectValue}
            onChange={(e) => onChange(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          >
            {(field.options ?? []).map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {field.description && (
            <p className="text-[11px] leading-relaxed text-slate-500">
              {field.description}
            </p>
          )}
        </div>
      );
    }

    case "toggle": {
      const checked = Boolean(value);
      return (
        <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2.5">
          <div className="pr-3">
            <span className="block text-xs font-medium text-slate-700">
              {field.label}
            </span>
            {field.description && (
              <span className="mt-0.5 block text-[11px] text-slate-500">
                {field.description}
              </span>
            )}
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none ${
              checked ? "bg-indigo-600" : "bg-slate-300"
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition duration-200 ${
                checked ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      );
    }

    case "range": {
      const numValue = typeof value === "number" ? value : (field.min ?? 1);
      return (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-slate-700">
              {field.label}
            </label>
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-600">
              {numValue}
            </span>
          </div>
          <input
            type="range"
            min={field.min ?? 1}
            max={field.max ?? 8}
            step={field.step ?? 1}
            value={numValue}
            onChange={(e) => onChange(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-indigo-600"
          />
          {field.description && (
            <p className="text-[11px] leading-relaxed text-slate-500">
              {field.description}
            </p>
          )}
        </div>
      );
    }

    case "image": {
      const imgValue = typeof value === "string" ? value : "";
      return (
        <ImageUploadField
          label={field.label}
          value={imgValue}
          onChange={onChange}
          description={field.description}
        />
      );
    }

    case "nav-links": {
      const links = Array.isArray(value) ? (value as NavigationLink[]) : [];
      return <NavLinksEditor links={links} onChange={onChange} />;
    }

    case "social-links": {
      const links = Array.isArray(value) ? (value as SocialLink[]) : [];
      return <SocialLinksEditor links={links} onChange={onChange} />;
    }

    case "product-picker": {
      const ids = Array.isArray(value) ? (value as string[]) : [];
      return (
        <ProductPickerField
          selectedIds={ids}
          maxCount={maxProductCount}
          onChange={onChange}
          description={field.description}
        />
      );
    }

    case "section-order": {
      const order = Array.isArray(value)
        ? (value as StorefrontSectionId[])
        : [];
      return (
        <SectionOrderControl
          order={order}
          onChange={onChange}
          description={field.description}
        />
      );
    }

    default:
      return null;
  }
}
