import React, { createContext, useState, useEffect, useMemo, useContext } from 'react';
import type { ThemeMode, AccentColor, ThemeContextType } from '../types';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
        return (localStorage.getItem('themeMode') as ThemeMode) || 'dark';
    }
    return 'dark';
  });

  const [accentColor, setAccentColor] = useState<AccentColor>(() => {
      if (typeof window !== 'undefined') {
        return (localStorage.getItem('accentColor') as AccentColor) || 'hacker-green';
      }
      return 'hacker-green';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('data-theme', themeMode);
    root.setAttribute('data-accent', accentColor);
    localStorage.setItem('themeMode', themeMode);
    localStorage.setItem('accentColor', accentColor);
  }, [themeMode, accentColor]);

  const value = useMemo(() => ({
    themeMode,
    accentColor,
    setThemeMode,
    setAccentColor,
  }), [themeMode, accentColor]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};