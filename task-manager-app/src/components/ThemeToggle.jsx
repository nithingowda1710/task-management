import { useTheme } from '../context/ThemeContext';
import { FaMoon, FaSun } from 'react-icons/fa';

/**
 * ThemeToggle Component
 * Button to toggle between dark and light modes
 * Shows sun icon in dark mode, moon icon in light mode
 */
export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  const handleClick = () => {
    console.log('ThemeToggle button clicked, isDark:', isDark);
    toggleTheme();
  };

  return (
    <button
      onClick={handleClick}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className="fixed top-4 right-4 z-40 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
      style={{
        backgroundColor: isDark ? '#374151' : '#e5e7eb',
        cursor: 'pointer',
      }}
      aria-label="Toggle theme"
    >
      {isDark ? (
        <FaSun size={24} color="#fcd34d" />
      ) : (
        <FaMoon size={24} color="#1f2937" />
      )}
    </button>
  );
}
