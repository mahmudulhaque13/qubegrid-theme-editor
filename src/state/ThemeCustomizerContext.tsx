"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import { THEME_STORAGE_KEY } from "@/data/defaultTheme";
import { sanitizeThemeConfig } from "@/lib/validators";
import { INITIAL_THEME_ENGINE_STATE, themeReducer } from "@/state/themeReducer";
import {
  EditorTabId,
  FeaturedProductsSettings,
  FooterSettings,
  GeneralSettings,
  HeaderSettings,
  HeroSettings,
  PreviewMode,
  StorefrontSectionId,
  ThemeConfig,
} from "@/types/theme";

interface ThemeCustomizerContextValue {
  theme: ThemeConfig;
  activeTab: EditorTabId;
  setActiveTab: (tab: EditorTabId) => void;
  previewMode: PreviewMode;
  setPreviewMode: (mode: PreviewMode) => void;
  canUndo: boolean;
  canRedo: boolean;
  updateGeneral: (payload: Partial<GeneralSettings>) => void;
  updateHeader: (payload: Partial<HeaderSettings>) => void;
  updateHero: (payload: Partial<HeroSettings>) => void;
  updateFeaturedProducts: (payload: Partial<FeaturedProductsSettings>) => void;
  updateFooter: (payload: Partial<FooterSettings>) => void;
  reorderSections: (order: StorefrontSectionId[]) => void;
  undo: () => void;
  redo: () => void;
  resetTheme: () => void;
  importTheme: (raw: unknown) => { success: boolean; error?: string };
}

const ThemeCustomizerContext =
  createContext<ThemeCustomizerContextValue | null>(null);

export function ThemeCustomizerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(
    themeReducer,
    INITIAL_THEME_ENGINE_STATE,
  );
  const [activeTab, setActiveTab] = useState<EditorTabId>("general");
  const [previewMode, setPreviewMode] = useState<PreviewMode>("desktop");
  const skipInitialPersistRef = useRef(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const syncViewportMode = () => {
      setPreviewMode(mediaQuery.matches ? "mobile" : "desktop");
    };

    const frameId = window.requestAnimationFrame(syncViewportMode);
    mediaQuery.addEventListener("change", syncViewportMode);

    return () => {
      window.cancelAnimationFrame(frameId);
      mediaQuery.removeEventListener("change", syncViewportMode);
    };
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        const sanitized = sanitizeThemeConfig(parsed);
        dispatch({ type: "HYDRATE_THEME", payload: sanitized });
      }
    } catch {
      // Ignore storage read errors and keep default theme
    }
  }, []);

  useEffect(() => {
    if (skipInitialPersistRef.current) {
      skipInitialPersistRef.current = false;
      return;
    }

    try {
      window.localStorage.setItem(
        THEME_STORAGE_KEY,
        JSON.stringify(state.present),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [state.present]);

  const updateGeneral = useCallback((payload: Partial<GeneralSettings>) => {
    dispatch({ type: "UPDATE_GENERAL", payload });
  }, []);

  const updateHeader = useCallback((payload: Partial<HeaderSettings>) => {
    dispatch({ type: "UPDATE_HEADER", payload });
  }, []);

  const updateHero = useCallback((payload: Partial<HeroSettings>) => {
    dispatch({ type: "UPDATE_HERO", payload });
  }, []);

  const updateFeaturedProducts = useCallback(
    (payload: Partial<FeaturedProductsSettings>) => {
      dispatch({ type: "UPDATE_FEATURED_PRODUCTS", payload });
    },
    [],
  );

  const updateFooter = useCallback((payload: Partial<FooterSettings>) => {
    dispatch({ type: "UPDATE_FOOTER", payload });
  }, []);

  const reorderSections = useCallback((order: StorefrontSectionId[]) => {
    dispatch({ type: "REORDER_SECTIONS", payload: order });
  }, []);

  const undo = useCallback(() => {
    dispatch({ type: "UNDO" });
  }, []);

  const redo = useCallback(() => {
    dispatch({ type: "REDO" });
  }, []);

  const resetTheme = useCallback(() => {
    dispatch({ type: "RESET_THEME" });
    try {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const importTheme = useCallback(
    (raw: unknown): { success: boolean; error?: string } => {
      if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
        return { success: false, error: "Invalid JSON theme structure." };
      }
      const sanitized = sanitizeThemeConfig(raw);
      dispatch({ type: "HYDRATE_THEME", payload: sanitized });
      return { success: true };
    },
    [],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTypingTarget =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (isTypingTarget) return;

      const isModifier = event.metaKey || event.ctrlKey;
      if (!isModifier) return;

      if (event.key.toLowerCase() === "z" && !event.shiftKey) {
        event.preventDefault();
        undo();
      } else if (
        event.key.toLowerCase() === "y" ||
        (event.key.toLowerCase() === "z" && event.shiftKey)
      ) {
        event.preventDefault();
        redo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo]);

  const value = useMemo<ThemeCustomizerContextValue>(
    () => ({
      theme: state.present,
      activeTab,
      setActiveTab,
      previewMode,
      setPreviewMode,
      canUndo: state.past.length > 0,
      canRedo: state.future.length > 0,
      updateGeneral,
      updateHeader,
      updateHero,
      updateFeaturedProducts,
      updateFooter,
      reorderSections,
      undo,
      redo,
      resetTheme,
      importTheme,
    }),
    [
      state.present,
      state.past.length,
      state.future.length,
      activeTab,
      previewMode,
      updateGeneral,
      updateHeader,
      updateHero,
      updateFeaturedProducts,
      updateFooter,
      reorderSections,
      undo,
      redo,
      resetTheme,
      importTheme,
    ],
  );

  return (
    <ThemeCustomizerContext.Provider value={value}>
      {children}
    </ThemeCustomizerContext.Provider>
  );
}

export function useThemeCustomizer(): ThemeCustomizerContextValue {
  const context = useContext(ThemeCustomizerContext);
  if (!context) {
    throw new Error(
      "useThemeCustomizer must be used within a ThemeCustomizerProvider",
    );
  }
  return context;
}
