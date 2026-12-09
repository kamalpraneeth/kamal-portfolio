'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export type ThemeMode = 'dark' | 'light';
export type GraphicsQualityMode = 'auto' | 'ultra' | 'high' | 'balanced' | 'performance';
export type ResolvedGraphicsQuality = 'ultra' | 'high' | 'balanced' | 'performance';

interface PortfolioPrefsContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  quickOverview: boolean;
  setQuickOverview: (val: boolean) => void;
  qualityMode: GraphicsQualityMode;
  resolvedQuality: ResolvedGraphicsQuality;
  setQualityMode: (mode: GraphicsQualityMode) => void;
  reportSlowFrame: (frameMs: number) => void;
}

const PortfolioPrefsContext = createContext<PortfolioPrefsContextValue | null>(null);

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = localStorage.getItem('kamal-theme');
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = localStorage.getItem('kamal-motion');
    if (saved === 'reduced') return true;
    if (saved === 'full') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

function getInitialQualityMode(): GraphicsQualityMode {
  if (typeof window === 'undefined') return 'auto';
  try {
    const saved = localStorage.getItem('kamal-gfx-quality');
    if (saved === 'ultra' || saved === 'high' || saved === 'balanced' || saved === 'performance') {
      return saved;
    }
    return 'auto';
  } catch {
    return 'auto';
  }
}

function detectHardwareBaseline(): ResolvedGraphicsQuality {
  if (typeof window === 'undefined') return 'balanced';
  const cores = navigator.hardwareConcurrency || 4;
  const isNarrow = window.innerWidth < 768;
  const isCoarse = window.matchMedia('(pointer: coarse)').matches;
  if (isNarrow || isCoarse || cores <= 2) return 'performance';
  if (cores <= 4) return 'balanced';
  if (cores >= 8 && (window.devicePixelRatio || 1) >= 1) return 'high';
  return 'balanced';
}

export function PortfolioPrefsProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [reducedMotion, setReducedMotion] = useState<boolean>(getInitialReducedMotion);
  const [quickOverview, setQuickOverview] = useState(false);
  const [qualityMode, setQualityModeState] = useState<GraphicsQualityMode>(getInitialQualityMode);
  const [autoQuality, setAutoQuality] = useState<ResolvedGraphicsQuality>('high');
  const slowFramesRef = useRef(0);
  const lastStepDownRef = useRef(0);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setAutoQuality(detectHardwareBaseline());
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', reducedMotion ? 'reduced' : 'full');
  }, [reducedMotion]);

  const resolvedQuality: ResolvedGraphicsQuality =
    qualityMode === 'auto' ? autoQuality : qualityMode;

  const setQualityMode = useCallback((mode: GraphicsQualityMode) => {
    setQualityModeState(mode);
    slowFramesRef.current = 0;
    try {
      localStorage.setItem('kamal-gfx-quality', mode);
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Stable adaptive step-down without rapid quality oscillation (requires 8 consecutive slow frames + 8s cooldown)
  const reportSlowFrame = useCallback(
    (frameMs: number) => {
      if (qualityMode !== 'auto') return;
      if (frameMs > 40) {
        slowFramesRef.current += 1;
        const now = performance.now();
        if (slowFramesRef.current >= 8 && now - lastStepDownRef.current > 8000) {
          slowFramesRef.current = 0;
          lastStepDownRef.current = now;
          setAutoQuality((cur) => {
            if (cur === 'ultra') return 'high';
            if (cur === 'high') return 'balanced';
            if (cur === 'balanced') return 'performance';
            return cur;
          });
        }
      } else if (frameMs < 20 && slowFramesRef.current > 0) {
        slowFramesRef.current = Math.max(0, slowFramesRef.current - 1);
      }
    },
    [qualityMode]
  );

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('kamal-theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const toggleReducedMotion = () => {
    setReducedMotion((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('kamal-motion', next ? 'reduced' : 'full');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <PortfolioPrefsContext.Provider
      value={{
        theme,
        toggleTheme,
        reducedMotion,
        toggleReducedMotion,
        quickOverview,
        setQuickOverview,
        qualityMode,
        resolvedQuality,
        setQualityMode,
        reportSlowFrame,
      }}
    >
      {children}
    </PortfolioPrefsContext.Provider>
  );
}

export function usePortfolioPrefs(): PortfolioPrefsContextValue {
  const ctx = useContext(PortfolioPrefsContext);
  if (!ctx) {
    throw new Error('usePortfolioPrefs must be used inside PortfolioPrefsProvider');
  }
  return ctx;
}
