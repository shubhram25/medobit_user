import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useColorScheme } from 'react-native';
import { getItem, setItem } from '@/utils/storage';

export type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  actualTheme: 'light' | 'dark';
  isLoading: boolean;
  changeTheme: (newTheme: Theme) => Promise<void>;
  isDark: boolean;
  isLight: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useColorScheme();
  const [theme, setTheme] = useState<Theme>('system');
  const [isLoading, setIsLoading] = useState(true);

  // Load saved theme preference on mount
  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const savedTheme = await getItem('theme');
      if (savedTheme) {
        setTheme(savedTheme as Theme);
      }
    } catch (error) {
      console.log('Error loading theme preference:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const changeTheme = useCallback(async (newTheme: Theme) => {
    try {
      console.log('Changing theme to:', newTheme);
      setTheme(newTheme);
      await setItem('theme', newTheme);
    } catch (error) {
      console.log('Error saving theme preference:', error);
    }
  }, []);

  // Get the actual theme to use (system theme or manual theme)
  const actualTheme = theme === 'system' ? systemColorScheme || 'light' : theme;

  const value: ThemeContextType = {
    theme,
    actualTheme,
    isLoading,
    changeTheme,
    isDark: actualTheme === 'dark',
    isLight: actualTheme === 'light',
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
