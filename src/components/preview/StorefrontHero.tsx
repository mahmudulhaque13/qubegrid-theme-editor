"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { GeneralSettings, HeroSettings, PreviewMode } from "@/types/theme";

interface StorefrontHeroProps {
  general: GeneralSettings;
  hero: HeroSettings;
  previewMode: PreviewMode;
}

interface HeroBackgroundImageProps {
  src: string;
  isMobile: boolean;
}

function HeroBackgroundImage({ src, isMobile }: HeroBackgroundImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return null;
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={src}
      alt=""
      aria-hidden="true"
      onError={() => setFailed(true)}
      className={`absolute inset-0 h-full w-full object-cover ${
        isMobile ? "object-[76%_center]" : "object-[center_35%]"
      }`}
    />
  );
}

export function StorefrontHero({
  general,
  hero,
  previewMode,
}: StorefrontHeroProps) {
  if (!hero.enabled) {
    return null;
  }

  const isMobile = previewMode === "mobile";

  return (
    <section
      style={{ backgroundColor: general.secondaryColor }}
      className={`relative flex items-center overflow-hidden text-white transition-colors ${
        isMobile ? "min-h-[320px]" : "min-h-[420px]"
      }`}
    >
      <HeroBackgroundImage
        key={hero.backgroundImage}
        src={hero.backgroundImage}
        isMobile={isMobile}
      />

      <div
        className={`absolute inset-0 ${
          isMobile
            ? "bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-slate-950/10"
            : "bg-gradient-to-r from-slate-950/80 via-slate-950/50 to-slate-950/15"
        }`}
        aria-hidden="true"
      />

      <div
        className={`relative mx-auto w-full max-w-6xl ${
          isMobile ? "px-5 py-11" : "px-8 py-20"
        }`}
      >
        <div className="max-w-2xl space-y-5">
          {hero.heading && (
            <h1
              className={`leading-tight font-bold tracking-tight text-white ${
                isMobile ? "text-2xl" : "text-4xl lg:text-5xl"
              }`}
            >
              {hero.heading}
            </h1>
          )}

          {hero.subheading && (
            <p
              className={`leading-relaxed text-slate-200 ${
                isMobile ? "text-sm" : "text-base lg:text-lg"
              }`}
            >
              {hero.subheading}
            </p>
          )}

          {hero.buttonText && (
            <div className="pt-2">
              <a
                href={hero.buttonUrl || "#featured-products"}
                onClick={(e) => e.preventDefault()}
                style={{ backgroundColor: general.primaryColor }}
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
              >
                <span>{hero.buttonText}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
