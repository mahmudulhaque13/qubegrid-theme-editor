export type FontFamily = "inter" | "poppins" | "playfair" | "roboto-mono";

export type SocialPlatform =
  | "instagram"
  | "twitter"
  | "facebook"
  | "youtube"
  | "linkedin";

export type EditorTabId =
  | "general"
  | "header"
  | "hero"
  | "featuredProducts"
  | "footer";

export type PreviewMode = "desktop" | "mobile";

// Reorderable storefront body sections
export type StorefrontSectionId = "hero" | "featuredProducts";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  badge?: string;
  rating: number;
}

export interface GeneralSettings {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: FontFamily;
}

export interface NavigationLink {
  id: string;
  label: string;
  url: string;
}

export interface HeaderSettings {
  logoUrl: string;
  navigationLinks: NavigationLink[];
  announcementEnabled: boolean;
  announcementText: string;
}

export interface HeroSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  backgroundImage: string;
  buttonText: string;
  buttonUrl: string;
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  heading: string;
  productCount: number;
  selectedProductIds: string[];
}

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label?: string;
  url: string;
}

export interface FooterSettings {
  description: string;
  socialLinks: SocialLink[];
  copyrightText: string;
}

export interface ThemeConfig {
  general: GeneralSettings;
  header: HeaderSettings;
  hero: HeroSettings;
  featuredProducts: FeaturedProductsSettings;
  footer: FooterSettings;
  sectionOrder: StorefrontSectionId[];
}
