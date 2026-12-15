"use client";

import React, { useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { GeneralSettings, HeaderSettings, PreviewMode } from "@/types/theme";

interface StorefrontHeaderProps {
  general: GeneralSettings;
  header: HeaderSettings;
  previewMode: PreviewMode;
}

function StoreLogo({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return null;
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-7 w-auto max-w-[120px] object-contain"
    />
  );
}

export function StorefrontHeader({
  general,
  header,
  previewMode,
}: StorefrontHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = previewMode === "mobile";

  return (
    <header className="w-full border-b border-slate-200 bg-white">
      {header.announcementEnabled && header.announcementText.trim() && (
        <div
          style={{ backgroundColor: general.primaryColor }}
          className="px-4 py-2 text-center text-xs font-medium text-white transition-colors"
        >
          {header.announcementText}
        </div>
      )}

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <StoreLogo
            key={header.logoUrl}
            src={header.logoUrl}
            alt={general.storeName || "Store logo"}
          />
          {general.storeName && (
            <span
              style={{ color: general.secondaryColor }}
              className="truncate text-base font-bold tracking-tight"
            >
              {general.storeName}
            </span>
          )}
        </div>

        {!isMobile && header.navigationLinks.length > 0 && (
          <nav className="flex items-center gap-6">
            {header.navigationLinks.map((link) => (
              <a
                key={link.id}
                href={link.url || "#"}
                onClick={(e) => e.preventDefault()}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Search store"
            className="rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            aria-label="Shopping bag"
            className="relative rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <ShoppingBag className="h-4 w-4" />
            <span
              style={{ backgroundColor: general.primaryColor }}
              className="absolute top-1 right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full text-[9px] font-bold text-white"
            >
              2
            </span>
          </button>

          {isMobile && (
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="rounded-lg p-1.5 text-slate-700 transition-colors hover:bg-slate-100"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          )}
        </div>
      </div>

      {isMobile && mobileMenuOpen && header.navigationLinks.length > 0 && (
        <nav className="border-t border-slate-100 bg-slate-50 px-5 py-3">
          <ul className="space-y-2">
            {header.navigationLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url || "#"}
                  onClick={(e) => e.preventDefault()}
                  className="block py-1 text-sm font-medium text-slate-700 hover:text-slate-900"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
