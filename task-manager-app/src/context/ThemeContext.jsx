import { createContext, useContext, useState, useEffect } from 'react';

/**
 * ThemeContext provides dark/light mode management
 * Saves theme preference to localStorage
 * Applies theme to document root element
 */
const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Initialize theme from localStorage or system preference
  const [isDark, setIsDark] = useState(() => {
    // Check localStorage first
    const saved = localStorage.getItem('theme');
    if (saved) {
      return saved === 'dark';
    }
    // Fallback to system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Apply theme to document and save preference
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      console.log('Dark mode enabled, class added:', root.classList.contains('dark'));
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      console.log('Light mode enabled, class removed:', !root.classList.contains('dark'));
    }
  }, [isDark]);

  // Toggle function
  const toggleTheme = () => {
    console.log('toggleTheme called, current isDark:', isDark);
    setIsDark(prev => {
      console.log('Setting isDark to:', !prev);
      return !prev;
    });
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Custom hook to use theme context
 * Usage: const { isDark, toggleTheme } = useTheme();
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
