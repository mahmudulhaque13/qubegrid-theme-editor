import { FontFamily, SocialPlatform, ThemeConfig } from "@/types/theme";

export const THEME_STORAGE_KEY = "qubegrid-theme-config";

export const MAX_HISTORY_LIMIT = 30;

export const FONT_OPTIONS: { value: FontFamily; label: string }[] = [
  { value: "inter", label: "Inter" },
  { value: "poppins", label: "Poppins" },
  { value: "playfair", label: "Playfair Display" },
  { value: "roboto-mono", label: "Roboto Mono" },
];

export const SOCIAL_PLATFORM_OPTIONS: {
  value: SocialPlatform;
  label: string;
}[] = [
  { value: "instagram", label: "Instagram" },
  { value: "twitter", label: "X (Twitter)" },
  { value: "facebook", label: "Facebook" },
  { value: "youtube", label: "YouTube" },
  { value: "linkedin", label: "LinkedIn" },
];

export const DEFAULT_THEME: ThemeConfig = {
  general: {
    storeName: "QubeGrid Studio",
    primaryColor: "#4f46e5",
    secondaryColor: "#0f172a",
    fontFamily: "inter",
  },
  header: {
    logoUrl: "/images/store-logo.svg",
    navigationLinks: [
      { id: "nav-1", label: "New Arrivals", url: "#new-arrivals" },
      { id: "nav-2", label: "Workspace", url: "#workspace" },
      { id: "nav-3", label: "Living", url: "#living" },
      { id: "nav-4", label: "Journal", url: "#journal" },
    ],
    announcementEnabled: true,
    announcementText: "Complimentary express shipping on orders over $100",
  },
  hero: {
    enabled: true,
    heading: "Thoughtfully Designed Objects for Modern Living",
    subheading:
      "Explore our curated collection of minimalist workspace essentials, everyday carry, and crafted home goods.",
    backgroundImage: "/images/hero-default.svg",
    buttonText: "Shop Collection",
    buttonUrl: "#featured-products",
  },
  featuredProducts: {
    enabled: true,
    heading: "Featured Essentials",
    productCount: 4,
    selectedProductIds: ["prod-1", "prod-2", "prod-3", "prod-4"],
  },
  footer: {
    description:
      "QubeGrid Studio crafts timeless everyday essentials designed to elevate your workspace and home environment.",
    socialLinks: [
      {
        id: "soc-1",
        platform: "instagram",
        label: "Instagram",
        url: "https://instagram.com",
      },
      {
        id: "soc-2",
        platform: "twitter",
        label: "Twitter",
        url: "https://twitter.com",
      },
      {
        id: "soc-3",
        platform: "youtube",
        label: "YouTube",
        url: "https://youtube.com",
      },
    ],
    copyrightText: "© 2026 QubeGrid Studio. All rights reserved.",
  },
  sectionOrder: ["hero", "featuredProducts"],
};
