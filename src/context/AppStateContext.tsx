import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useColorScheme } from '@mui/material/styles';

export type Lang = 'zh' | 'en';

interface AppStateValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  resolvedMode: 'light' | 'dark';
  toggleColorMode: () => void;
}

const AppStateContext = createContext<AppStateValue | null>(null);

function getInitialLang(): Lang {
  try {
    const params = new URLSearchParams(window.location.search);
    const p = params.get('lang');
    if (p === 'en' || p === 'zh') return p;
    const saved = localStorage.getItem('anan_lang');
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {
    // ignore storage errors
  }
  return 'zh';
}

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  const [searchOpen, setSearchOpen] = useState(false);
  const { mode, systemMode, setMode } = useColorScheme();

  const resolvedMode: 'light' | 'dark' =
    mode === 'dark' || (mode === 'system' && systemMode === 'dark') ? 'dark' : 'light';

  // Sync HTML attributes and localStorage for cross-page compatibility with static reports
  useEffect(() => {
    document.documentElement.setAttribute('data-mui-color-scheme', resolvedMode);
    document.documentElement.setAttribute('data-theme', resolvedMode);
    try {
      localStorage.setItem('anan_theme', resolvedMode);
      localStorage.setItem('aapl_monograph_theme', resolvedMode);
    } catch {
      // ignore
    }
  }, [resolvedMode]);

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.documentElement.setAttribute('data-lang', lang);
    try {
      localStorage.setItem('anan_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Global keyboard shortcuts: Cmd/Ctrl+K or '/' opens command search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (
        e.key === '/' &&
        !searchOpen &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'zh' ? 'en' : 'zh')), []);
  const toggleColorMode = useCallback(() => {
    setMode(resolvedMode === 'dark' ? 'light' : 'dark');
  }, [resolvedMode, setMode]);

  return (
    <AppStateContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        searchOpen,
        setSearchOpen,
        resolvedMode,
        toggleColorMode,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export function useAppState(): AppStateValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
