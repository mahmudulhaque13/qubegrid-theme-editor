"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import { SOCIAL_PLATFORM_OPTIONS } from "@/data/defaultTheme";
import { isValidUrl } from "@/lib/validators";
import { SocialLink, SocialPlatform } from "@/types/theme";

interface SocialLinksEditorProps {
  links: SocialLink[];
  onChange: (links: SocialLink[]) => void;
}

export function SocialLinksEditor({ links, onChange }: SocialLinksEditorProps) {
  const handleAdd = () => {
    const nextLink: SocialLink = {
      id: `soc-${Date.now()}`,
      platform: "instagram",
      label: "Instagram",
      url: "https://instagram.com",
    };
    onChange([...links, nextLink]);
  };

  const handlePlatformChange = (id: string, platform: SocialPlatform) => {
    const matched = SOCIAL_PLATFORM_OPTIONS.find(
      (opt) => opt.value === platform,
    );
    onChange(
      links.map((link) =>
        link.id === id
          ? { ...link, platform, label: matched?.label ?? platform }
          : link,
      ),
    );
  };

  const handleUrlChange = (id: string, url: string) => {
    onChange(links.map((link) => (link.id === id ? { ...link, url } : link)));
  };

  const handleRemove = (id: string) => {
    onChange(links.filter((link) => link.id !== id));
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-700">
          Social Profiles ({links.length})
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600 transition-colors hover:bg-indigo-100"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Social
        </button>
      </div>

      {links.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-200 py-4 text-center text-xs text-slate-400">
          No social links added yet. Click &ldquo;Add Social&rdquo; to add one.
        </div>
      ) : (
        <div className="space-y-2">
          {links.map((link) => {
            const urlValid = isValidUrl(link.url);
            return (
              <div
                key={link.id}
                className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50/70 p-2.5"
              >
                <div className="flex items-center gap-2">
                  <select
                    value={link.platform}
                    onChange={(e) =>
                      handlePlatformChange(
                        link.id,
                        e.target.value as SocialPlatform,
                      )
                    }
                    className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                  >
                    {SOCIAL_PLATFORM_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleRemove(link.id)}
                    aria-label={`Remove ${link.platform}`}
                    className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <input
                  type="text"
                  value={link.url}
                  onChange={(e) => handleUrlChange(link.id, e.target.value)}
                  placeholder="https://..."
                  className={`w-full rounded-md border bg-white px-2.5 py-1.5 text-xs text-slate-600 placeholder:text-slate-400 focus:ring-2 focus:outline-none ${
                    urlValid
                      ? "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20"
                      : "border-rose-300 focus:border-rose-500 focus:ring-rose-500/20"
                  }`}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
