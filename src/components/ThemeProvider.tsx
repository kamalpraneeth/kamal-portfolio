'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'dark' | 'light';

interface PortfolioPrefsContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  quickOverview: boolean;
  setQuickOverview: (val: boolean) => void;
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

export function PortfolioPrefsProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [reducedMotion, setReducedMotion] = useState<boolean>(getInitialReducedMotion);
  const [quickOverview, setQuickOverview] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', reducedMotion ? 'reduced' : 'full');
  }, [reducedMotion]);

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
