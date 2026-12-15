"use client";

import React from "react";
import {
  FooterSettings,
  GeneralSettings,
  HeaderSettings,
  PreviewMode,
  SocialPlatform,
} from "@/types/theme";

interface StorefrontFooterProps {
  general: GeneralSettings;
  header: HeaderSettings;
  footer: FooterSettings;
  previewMode: PreviewMode;
}

function SocialPlatformIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "twitter":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "youtube":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
  }
}

export function StorefrontFooter({
  general,
  header,
  footer,
  previewMode,
}: StorefrontFooterProps) {
  const isMobile = previewMode === "mobile";

  return (
    <footer
      style={{ backgroundColor: general.secondaryColor }}
      className="mt-auto w-full text-white transition-colors"
    >
      <div
        className={`mx-auto max-w-6xl ${isMobile ? "px-5 py-10" : "px-8 py-14"}`}
      >
        <div
          className={`grid gap-8 ${isMobile ? "grid-cols-1" : "grid-cols-12"}`}
        >
          <div className={isMobile ? "space-y-3" : "col-span-7 space-y-3.5"}>
            {general.storeName && (
              <p className="text-lg font-bold tracking-tight text-white">
                {general.storeName}
              </p>
            )}

            {footer.description && (
              <p className="max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
                {footer.description}
              </p>
            )}

            {footer.socialLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {footer.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url || "#"}
                    onClick={(e) => e.preventDefault()}
                    aria-label={social.label || social.platform}
                    title={social.label || social.platform}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-200 transition-colors hover:bg-white/20 hover:text-white"
                  >
                    <SocialPlatformIcon platform={social.platform} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {header.navigationLinks.length > 0 && (
            <div className={isMobile ? "space-y-2.5" : "col-span-5 space-y-3"}>
              <p className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                Quick Links
              </p>
              <ul className="space-y-2">
                {header.navigationLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url || "#"}
                      onClick={(e) => e.preventDefault()}
                      className="text-xs text-slate-300 transition-colors hover:text-white sm:text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>{footer.copyrightText}</p>
          <span
            style={{ backgroundColor: general.primaryColor }}
            className="inline-block h-1.5 w-8 rounded-full"
            aria-hidden="true"
          />
        </div>
      </div>
    </footer>
  );
}
