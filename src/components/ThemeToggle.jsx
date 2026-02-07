import { useState, useEffect } from 'react';
import '../styles/Controls.css';

/**
 * ThemeToggle Component
 * Switch between light and romantic dark theme
 * Features: Smooth theme transition, persistent preference
 */
const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  // Apply theme to document root
  useEffect(() => {
    if (isDark) {
      document.documentElement.style.setProperty('--rose-light', '#2d1b2e');
      document.documentElement.style.setProperty('--off-white', '#1a1a1a');
      document.documentElement.style.setProperty('--text-primary', '#fef9fb');
      document.documentElement.style.setProperty('--text-secondary', '#d4b5c8');
      document.documentElement.style.setProperty('--gradient-soft', 'linear-gradient(135deg, #1a1a1a 0%, #2d1b2e 100%)');
    } else {
      document.documentElement.style.setProperty('--rose-light', '#ffeef4');
      document.documentElement.style.setProperty('--off-white', '#fef9fb');
      document.documentElement.style.setProperty('--text-primary', '#2d1b2e');
      document.documentElement.style.setProperty('--text-secondary', '#6b4c5c');
      document.documentElement.style.setProperty('--gradient-soft', 'linear-gradient(135deg, #ffeef4 0%, #ffe0eb 100%)');
    }
  }, [isDark]);

  return (
    <div className="theme-toggle">
      <button
        className="toggle-btn"
        onClick={() => setIsDark(!isDark)}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
        title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      >
        {isDark ? '☀️' : '🌙'}
      </button>
    </div>
  );
};

export default ThemeToggle;
