import { DEFAULT_THEME, FONT_OPTIONS } from "@/data/defaultTheme";
import { FontFamily, StorefrontSectionId, ThemeConfig } from "@/types/theme";

export const MAX_IMAGE_SIZE_BYTES = 2 * 1024 * 1024;

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
];

const VALID_FONTS = new Set<FontFamily>(
  FONT_OPTIONS.map((option) => option.value),
);

const VALID_SECTIONS: StorefrontSectionId[] = ["hero", "featuredProducts"];

export function validateImageFile(file: File): {
  valid: boolean;
  error?: string;
} {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: "Unsupported format. Please upload JPG, PNG, WebP, or SVG.",
    };
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return {
      valid: false,
      error: "Image size must be smaller than 2MB.",
    };
  }

  return { valid: true };
}

export function isValidHexColor(value: string): boolean {
  return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value.trim());
}

export function isValidUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return true;

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function sanitizeThemeConfig(raw: unknown): ThemeConfig {
  if (!isRecord(raw)) {
    return DEFAULT_THEME;
  }

  const generalRaw = isRecord(raw.general) ? raw.general : {};
  const headerRaw = isRecord(raw.header) ? raw.header : {};
  const heroRaw = isRecord(raw.hero) ? raw.hero : {};
  const featuredRaw = isRecord(raw.featuredProducts)
    ? raw.featuredProducts
    : {};
  const footerRaw = isRecord(raw.footer) ? raw.footer : {};

  const fontCandidate = generalRaw.fontFamily as FontFamily;
  const fontFamily = VALID_FONTS.has(fontCandidate)
    ? fontCandidate
    : DEFAULT_THEME.general.fontFamily;

  const rawOrder = Array.isArray(raw.sectionOrder) ? raw.sectionOrder : [];
  const filteredOrder = rawOrder.filter((id): id is StorefrontSectionId =>
    VALID_SECTIONS.includes(id as StorefrontSectionId),
  );
  const sectionOrder =
    filteredOrder.length === VALID_SECTIONS.length
      ? filteredOrder
      : DEFAULT_THEME.sectionOrder;

  const rawCount =
    typeof featuredRaw.productCount === "number"
      ? featuredRaw.productCount
      : DEFAULT_THEME.featuredProducts.productCount;
  const productCount = Math.min(8, Math.max(1, Math.round(rawCount)));

  return {
    general: {
      storeName:
        typeof generalRaw.storeName === "string"
          ? generalRaw.storeName
          : DEFAULT_THEME.general.storeName,
      primaryColor:
        typeof generalRaw.primaryColor === "string" &&
        isValidHexColor(generalRaw.primaryColor)
          ? generalRaw.primaryColor
          : DEFAULT_THEME.general.primaryColor,
      secondaryColor:
        typeof generalRaw.secondaryColor === "string" &&
        isValidHexColor(generalRaw.secondaryColor)
          ? generalRaw.secondaryColor
          : DEFAULT_THEME.general.secondaryColor,
      fontFamily,
    },
    header: {
      logoUrl:
        typeof headerRaw.logoUrl === "string"
          ? headerRaw.logoUrl
          : DEFAULT_THEME.header.logoUrl,
      navigationLinks: Array.isArray(headerRaw.navigationLinks)
        ? headerRaw.navigationLinks
        : DEFAULT_THEME.header.navigationLinks,
      announcementEnabled:
        typeof headerRaw.announcementEnabled === "boolean"
          ? headerRaw.announcementEnabled
          : DEFAULT_THEME.header.announcementEnabled,
      announcementText:
        typeof headerRaw.announcementText === "string"
          ? headerRaw.announcementText
          : DEFAULT_THEME.header.announcementText,
    },
    hero: {
      enabled:
        typeof heroRaw.enabled === "boolean"
          ? heroRaw.enabled
          : DEFAULT_THEME.hero.enabled,
      heading:
        typeof heroRaw.heading === "string"
          ? heroRaw.heading
          : DEFAULT_THEME.hero.heading,
      subheading:
        typeof heroRaw.subheading === "string"
          ? heroRaw.subheading
          : DEFAULT_THEME.hero.subheading,
      backgroundImage:
        typeof heroRaw.backgroundImage === "string"
          ? heroRaw.backgroundImage
          : DEFAULT_THEME.hero.backgroundImage,
      buttonText:
        typeof heroRaw.buttonText === "string"
          ? heroRaw.buttonText
          : DEFAULT_THEME.hero.buttonText,
      buttonUrl:
        typeof heroRaw.buttonUrl === "string"
          ? heroRaw.buttonUrl
          : DEFAULT_THEME.hero.buttonUrl,
    },
    featuredProducts: {
      enabled:
        typeof featuredRaw.enabled === "boolean"
          ? featuredRaw.enabled
          : DEFAULT_THEME.featuredProducts.enabled,
      heading:
        typeof featuredRaw.heading === "string"
          ? featuredRaw.heading
          : DEFAULT_THEME.featuredProducts.heading,
      productCount,
      selectedProductIds: Array.isArray(featuredRaw.selectedProductIds)
        ? featuredRaw.selectedProductIds
        : DEFAULT_THEME.featuredProducts.selectedProductIds,
    },
    footer: {
      description:
        typeof footerRaw.description === "string"
          ? footerRaw.description
          : DEFAULT_THEME.footer.description,
      socialLinks: Array.isArray(footerRaw.socialLinks)
        ? footerRaw.socialLinks
        : DEFAULT_THEME.footer.socialLinks,
      copyrightText:
        typeof footerRaw.copyrightText === "string"
          ? footerRaw.copyrightText
          : DEFAULT_THEME.footer.copyrightText,
    },
    sectionOrder,
  };
}
