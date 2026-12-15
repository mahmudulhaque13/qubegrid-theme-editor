import { FONT_OPTIONS } from "@/data/defaultTheme";
import { EditorTabId } from "@/types/theme";

export type FieldType =
  | "text"
  | "textarea"
  | "color"
  | "select"
  | "toggle"
  | "range"
  | "image"
  | "nav-links"
  | "social-links"
  | "product-picker"
  | "section-order";

export interface SelectOption {
  value: string;
  label: string;
}

export interface FormFieldSchema {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  description?: string;
  options?: SelectOption[];
  min?: number;
  max?: number;
  step?: number;
  maxLength?: number;
  visibleWhen?: {
    field: string;
    equals: boolean;
  };
}

export interface TabSchema {
  id: EditorTabId;
  label: string;
  description: string;
  fields: FormFieldSchema[];
}

export const EDITOR_TAB_SCHEMAS: TabSchema[] = [
  {
    id: "general",
    label: "General",
    description: "Brand identity, colors, typography, and page layout order.",
    fields: [
      {
        key: "storeName",
        label: "Store Name",
        type: "text",
        placeholder: "Enter store name",
        maxLength: 50,
      },
      {
        key: "primaryColor",
        label: "Primary Brand Color",
        type: "color",
        description: "Applied to buttons, active badges, and primary accents.",
      },
      {
        key: "secondaryColor",
        label: "Secondary Surface Color",
        type: "color",
        description: "Applied to dark banners, headings, and footer surfaces.",
      },
      {
        key: "fontFamily",
        label: "Storefront Typography",
        type: "select",
        options: FONT_OPTIONS,
      },
      {
        key: "sectionOrder",
        label: "Storefront Section Order",
        type: "section-order",
        description: "Drag and drop to reorder storefront body sections.",
      },
    ],
  },
  {
    id: "header",
    label: "Header",
    description: "Store logo, announcement bar, and top navigation links.",
    fields: [
      {
        key: "logoUrl",
        label: "Store Logo",
        type: "image",
        description: "Upload a custom logo or paste an image URL.",
      },
      {
        key: "announcementEnabled",
        label: "Show Announcement Bar",
        type: "toggle",
      },
      {
        key: "announcementText",
        label: "Announcement Message",
        type: "text",
        placeholder: "e.g. Free shipping on orders over $100",
        maxLength: 120,
        visibleWhen: {
          field: "announcementEnabled",
          equals: true,
        },
      },
      {
        key: "navigationLinks",
        label: "Navigation Links",
        type: "nav-links",
      },
    ],
  },
  {
    id: "hero",
    label: "Hero",
    description:
      "Main promotional banner, copy, background, and call to action.",
    fields: [
      {
        key: "enabled",
        label: "Show Hero Section",
        type: "toggle",
      },
      {
        key: "heading",
        label: "Headline",
        type: "text",
        placeholder: "Enter main hero headline",
        maxLength: 90,
      },
      {
        key: "subheading",
        label: "Subheading",
        type: "textarea",
        placeholder: "Write a short supporting description",
        maxLength: 220,
      },
      {
        key: "backgroundImage",
        label: "Banner Image",
        type: "image",
        description: "Recommended wide landscape image (JPG, PNG, WebP, SVG).",
      },
      {
        key: "buttonText",
        label: "Button Label",
        type: "text",
        placeholder: "e.g. Shop Collection",
        maxLength: 30,
      },
      {
        key: "buttonUrl",
        label: "Button Link",
        type: "text",
        placeholder: "#featured-products",
      },
    ],
  },
  {
    id: "featuredProducts",
    label: "Products",
    description:
      "Configure the featured product showcase and catalog selection.",
    fields: [
      {
        key: "enabled",
        label: "Show Featured Products",
        type: "toggle",
      },
      {
        key: "heading",
        label: "Section Heading",
        type: "text",
        placeholder: "e.g. Featured Essentials",
        maxLength: 60,
      },
      {
        key: "productCount",
        label: "Products to Display",
        type: "range",
        min: 1,
        max: 8,
        step: 1,
      },
      {
        key: "selectedProductIds",
        label: "Curated Products",
        type: "product-picker",
        description: "Choose which catalog items appear in this section.",
      },
    ],
  },
  {
    id: "footer",
    label: "Footer",
    description: "Store summary, social profiles, and copyright notice.",
    fields: [
      {
        key: "description",
        label: "About Store",
        type: "textarea",
        placeholder: "Short brand description shown in footer",
        maxLength: 240,
      },
      {
        key: "socialLinks",
        label: "Social Links",
        type: "social-links",
      },
      {
        key: "copyrightText",
        label: "Copyright Text",
        type: "text",
        placeholder: "© 2026 QubeGrid. All rights reserved.",
        maxLength: 100,
      },
    ],
  },
];
