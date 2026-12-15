"use client";

import React from "react";
import { ShoppingBag, Star } from "lucide-react";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import {
  FeaturedProductsSettings,
  GeneralSettings,
  PreviewMode,
  Product,
} from "@/types/theme";

interface StorefrontFeaturedProductsProps {
  general: GeneralSettings;
  featuredProducts: FeaturedProductsSettings;
  previewMode: PreviewMode;
}

export function StorefrontFeaturedProducts({
  general,
  featuredProducts,
  previewMode,
}: StorefrontFeaturedProductsProps) {
  if (!featuredProducts.enabled) {
    return null;
  }

  const isMobile = previewMode === "mobile";

  const selectedProducts = featuredProducts.selectedProductIds
    .map((id) => MOCK_PRODUCTS.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product));

  const visibleProducts = selectedProducts.slice(
    0,
    featuredProducts.productCount,
  );

  return (
    <section
      id="featured-products"
      className={`mx-auto max-w-6xl ${isMobile ? "px-4 py-10" : "px-8 py-16"}`}
    >
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          {featuredProducts.heading && (
            <h2
              style={{ color: general.secondaryColor }}
              className={`font-bold tracking-tight ${
                isMobile ? "text-xl" : "text-2xl lg:text-3xl"
              }`}
            >
              {featuredProducts.heading}
            </h2>
          )}
          <p className="mt-1 text-xs text-slate-500">
            Showing {visibleProducts.length} of {selectedProducts.length}{" "}
            selected items
          </p>
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-12 text-center">
          <p className="text-sm font-medium text-slate-600">
            No products selected to display
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Choose products from the Products tab in the editor panel.
          </p>
        </div>
      ) : (
        <div
          className={`grid ${
            isMobile
              ? "grid-cols-2 gap-3.5"
              : "grid-cols-2 gap-6 lg:grid-cols-4"
          }`}
        >
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-slate-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                />

                {product.badge && (
                  <span
                    style={{ backgroundColor: general.primaryColor }}
                    className="absolute top-2.5 left-2.5 rounded-md px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase"
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-3.5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                    <span>{product.category}</span>
                    <span className="inline-flex items-center gap-0.5 font-medium text-amber-500">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {product.rating.toFixed(1)}
                    </span>
                  </div>

                  <h3 className="mt-1 line-clamp-2 text-xs font-semibold text-slate-800 sm:text-sm">
                    {product.name}
                  </h3>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 pt-2">
                  <div className="flex items-baseline gap-1.5">
                    <span
                      style={{ color: general.secondaryColor }}
                      className="text-sm font-bold"
                    >
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-slate-400 line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-label={`Add ${product.name} to bag`}
                    style={{ backgroundColor: general.primaryColor }}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white transition-opacity hover:opacity-90"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
