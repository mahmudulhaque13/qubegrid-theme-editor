import { DEFAULT_THEME, MAX_HISTORY_LIMIT } from "@/data/defaultTheme";
import {
  FeaturedProductsSettings,
  FooterSettings,
  GeneralSettings,
  HeaderSettings,
  HeroSettings,
  StorefrontSectionId,
  ThemeConfig,
} from "@/types/theme";

export interface ThemeEngineState {
  past: ThemeConfig[];
  present: ThemeConfig;
  future: ThemeConfig[];
}

export type ThemeAction =
  | { type: "HYDRATE_THEME"; payload: ThemeConfig }
  | { type: "UPDATE_GENERAL"; payload: Partial<GeneralSettings> }
  | { type: "UPDATE_HEADER"; payload: Partial<HeaderSettings> }
  | { type: "UPDATE_HERO"; payload: Partial<HeroSettings> }
  | {
      type: "UPDATE_FEATURED_PRODUCTS";
      payload: Partial<FeaturedProductsSettings>;
    }
  | { type: "UPDATE_FOOTER"; payload: Partial<FooterSettings> }
  | { type: "REORDER_SECTIONS"; payload: StorefrontSectionId[] }
  | { type: "UNDO" }
  | { type: "REDO" }
  | { type: "RESET_THEME" };

export const INITIAL_THEME_ENGINE_STATE: ThemeEngineState = {
  past: [],
  present: DEFAULT_THEME,
  future: [],
};

function commitChange(
  state: ThemeEngineState,
  nextPresent: ThemeConfig,
): ThemeEngineState {
  const nextPast = [...state.past, state.present].slice(-MAX_HISTORY_LIMIT);

  return {
    past: nextPast,
    present: nextPresent,
    future: [],
  };
}

export function themeReducer(
  state: ThemeEngineState,
  action: ThemeAction,
): ThemeEngineState {
  switch (action.type) {
    case "HYDRATE_THEME":
      return {
        past: [],
        present: action.payload,
        future: [],
      };

    case "UPDATE_GENERAL":
      return commitChange(state, {
        ...state.present,
        general: {
          ...state.present.general,
          ...action.payload,
        },
      });

    case "UPDATE_HEADER":
      return commitChange(state, {
        ...state.present,
        header: {
          ...state.present.header,
          ...action.payload,
        },
      });

    case "UPDATE_HERO":
      return commitChange(state, {
        ...state.present,
        hero: {
          ...state.present.hero,
          ...action.payload,
        },
      });

    case "UPDATE_FEATURED_PRODUCTS":
      return commitChange(state, {
        ...state.present,
        featuredProducts: {
          ...state.present.featuredProducts,
          ...action.payload,
        },
      });

    case "UPDATE_FOOTER":
      return commitChange(state, {
        ...state.present,
        footer: {
          ...state.present.footer,
          ...action.payload,
        },
      });

    case "REORDER_SECTIONS":
      return commitChange(state, {
        ...state.present,
        sectionOrder: action.payload,
      });

    case "UNDO": {
      if (state.past.length === 0) return state;

      const previous = state.past[state.past.length - 1];
      const nextPast = state.past.slice(0, -1);

      return {
        past: nextPast,
        present: previous,
        future: [state.present, ...state.future],
      };
    }

    case "REDO": {
      if (state.future.length === 0) return state;

      const [next, ...remainingFuture] = state.future;
      const nextPast = [...state.past, state.present].slice(-MAX_HISTORY_LIMIT);

      return {
        past: nextPast,
        present: next,
        future: remainingFuture,
      };
    }

    case "RESET_THEME":
      return commitChange(state, DEFAULT_THEME);

    default:
      return state;
  }
}
