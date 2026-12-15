"use client";

import React from "react";
import { Check } from "lucide-react";
import { MOCK_PRODUCTS } from "@/data/mockProducts";

interface ProductPickerFieldProps {
  selectedIds: string[];
  maxCount: number;
  onChange: (ids: string[]) => void;
  description?: string;
}

export function ProductPickerField({
  selectedIds,
  maxCount,
  onChange,
  description,
}: ProductPickerFieldProps) {
  const handleToggle = (productId: string) => {
    if (selectedIds.includes(productId)) {
      onChange(selectedIds.filter((id) => id !== productId));
    } else {
      onChange([...selectedIds, productId]);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-700">
          Selected ({selectedIds.length} of {MOCK_PRODUCTS.length})
        </span>
        <span className="text-[11px] text-slate-500">
          Showing up to {maxCount}
        </span>
      </div>

      <div className="max-h-64 space-y-1.5 overflow-y-auto pr-1">
        {MOCK_PRODUCTS.map((product) => {
          const isSelected = selectedIds.includes(product.id);

          return (
            <button
              key={product.id}
              type="button"
              onClick={() => handleToggle(product.id)}
              className={`flex w-full items-center gap-2.5 rounded-lg border p-2 text-left transition-colors ${
                isSelected
                  ? "border-indigo-500 bg-indigo-50/60"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <div className="h-9 w-9 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-slate-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain p-1"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-slate-800">
                  {product.name}
                </p>
                <p className="text-[11px] text-slate-500">
                  {product.category} · ${product.price}
                </p>
              </div>

              <div
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                  isSelected
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-300 bg-white"
                }`}
              >
                {isSelected && <Check className="h-3 w-3 stroke-[2.5]" />}
              </div>
            </button>
          );
        })}
      </div>

      {description && (
        <p className="text-[11px] leading-relaxed text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}
