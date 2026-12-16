# QubeGrid Theme Editor

A real-time, schema-driven e-commerce storefront theme customization studio built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

QubeGrid Theme Editor allows merchants to customize their storefront's branding, typography, navigation, announcement bar, hero banner, featured products, and footer through an interactive editor with instant desktop and mobile previews.

## Live Demo

- [Open QubeGrid Theme Editor](https://qubegrid-theme-editor-five.vercel.app/)

## Features

- **Real-Time Storefront Preview:** Instantly preview theme changes across the Header, Hero Banner, Featured Products, and Footer without page reloads.
- **Schema-Driven Customization Panel:** Five organized tabs — General, Header, Hero, Products, and Footer — generated from declarative field configurations.
- **Drag-and-Drop Section Reordering:** Reorder storefront sections using `@dnd-kit`, including pointer and keyboard interactions.
- **Desktop & Mobile Preview:** Switch between desktop and mobile storefront layouts to inspect responsive behavior, with automatic mobile preview defaults on smaller viewports.
- **Undo / Redo:** Track theme editing history using a `past`, `present`, and `future` state structure, with a maximum history of 30 snapshots.
- **Theme Persistence:** Automatically save theme configuration to `localStorage` so settings remain available after browser refreshes.
- **Theme Import & Export:** Export and import theme configurations as JSON files with validation.
- **Theme Reset:** Restore the default theme configuration through a confirmation step.
- **Client-Side Validation:** Validate theme values, URLs, and uploaded images to prevent invalid configuration data.
- **Image Upload:** Support image uploads with file type and size validation.

## Tech Stack

### Core Technologies

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Fonts:** `next/font/google`
- **Icons:** `lucide-react`

### Additional Libraries

- **Drag & Drop:** `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`

### Development Tools

- ESLint
- TypeScript

## Project Structure

```text
public/
├── images/
└── products/

src/
├── app/
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── editor/
│   │   ├── FieldRenderer.tsx
│   │   ├── ImageUploadField.tsx
│   │   ├── NavLinksEditor.tsx
│   │   ├── ProductPickerField.tsx
│   │   ├── SectionOrderControl.tsx
│   │   └── SocialLinksEditor.tsx
│   │
│   ├── preview/
│   │   ├── StorefrontFeaturedProducts.tsx
│   │   ├── StorefrontFooter.tsx
│   │   ├── StorefrontHeader.tsx
│   │   ├── StorefrontHero.tsx
│   │   └── StorefrontPreviewFrame.tsx
│   │
│   └── studio/
│       ├── CustomizationPanel.tsx
│       └── StudioTopBar.tsx
│
├── config/
│   └── formSchemas.ts
│
├── data/
│   ├── defaultTheme.ts
│   └── mockProducts.ts
│
├── lib/
│   └── validators.ts
│
├── state/
│   ├── ThemeCustomizerContext.tsx
│   └── themeReducer.ts
│
└── types/
    └── theme.ts
```

## Setup & Local Development

### Prerequisites

- Node.js `20.9.0` or later
- npm `10` or later

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/mahmudulhaque13/qubegrid-theme-editor.git
   ```

2. Navigate to the project directory:

   ```bash
   cd qubegrid-theme-editor
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the application:
   Visit `http://localhost:3000` in your browser.

### Available Scripts

| Command            | Description                            |
| :----------------- | :------------------------------------- |
| `npm run dev`      | Starts the Next.js development server. |
| `npm run build`    | Creates an optimized production build. |
| `npm run start`    | Starts the production server.          |
| `npm run lint`     | Runs ESLint.                           |
| `npx tsc --noEmit` | Performs TypeScript type checking.     |

## Component Architecture & State Management

The application separates state management, form configuration, and storefront rendering into three main layers. This separation helps keep state transitions predictable, components reusable, and the customization experience maintainable.

### 1. Centralized State Management (`ThemeCustomizerContext` and `themeReducer`)

- Theme configuration is managed centrally using React Context and `useReducer`.
- The reducer handles theme updates through predictable state transitions.
- Undo and Redo functionality uses a history structure containing `past`, `present`, and `future` snapshots.
- Theme updates preserve previous snapshots, limit history to 30 entries, and clear the `future` history when a new edit is made.
- Immutable state updates help prevent unintended mutations.

### 2. Persistence & Validation (`localStorage` and `validators.ts`)

- Theme configuration is automatically synchronized with `localStorage`.
- Theme data loaded from storage and imported JSON files is validated before being applied.
- `sanitizeThemeConfig()` validates configuration values, including hexadecimal colors and URL protocols, and uses the default theme configuration as a fallback for invalid or missing values.
- Uploaded images are validated separately according to supported file types and size limits.
- Temporary interface states, such as the active editor tab and preview mode, remain separate from the persisted theme configuration.

### 3. Schema-Driven Editor (`formSchemas.ts` and `FieldRenderer`)

- Editor tabs and their fields are defined through declarative configuration objects in `EDITOR_TAB_SCHEMAS`.
- `FieldRenderer` selects the appropriate form control based on the field type.
- Conditional field visibility can be controlled through `visibleWhen` rules.
- Specialized components handle more complex editing operations, including navigation links, social links, product selection, image uploads, and section ordering.
- This approach reduces repetitive form markup and makes the editor easier to extend.

### 4. Live Storefront Preview (`StorefrontPreviewFrame`)

- The preview consumes the current theme configuration from the centralized state.
- Storefront sections are rendered using the configured section order.
- Theme settings such as colors, typography, logos, and content are reflected in the preview.
- Desktop and mobile preview modes allow users to inspect different storefront layouts.
- Separate preview components handle the Header, Hero, Featured Products, and Footer.

## Testing & Quality Checks

The project can be checked locally using the following commands:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Manual testing covers:

- Theme customization and live preview updates.
- Navigation and social link management.
- Hero and Featured Products visibility.
- Desktop and mobile preview behavior.
- Undo and Redo operations.
- Theme persistence after browser refresh.
- JSON import and export.
- Drag-and-drop section ordering.
- Image upload validation.
- Resetting the theme configuration.

## Future Improvements

- Automated unit and component testing.
- Expanded storefront customization options.
- Additional theme templates and product layouts.

---

Built with Next.js, React, TypeScript, and Tailwind CSS.
