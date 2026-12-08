import { useState, useEffect } from 'react';
import { RiSunLine, RiMoonLine } from 'react-icons/ri';

export default function ThemeToggle({ className = '' }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = saved ? saved === 'dark' : prefersDark;
    setIsDark(initial);
    document.documentElement.setAttribute('data-theme', initial ? 'dark' : 'light');
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`
        relative
        h-10 w-10
        rounded-full
        flex items-center justify-center
        transition-all duration-300 ease-out
        border border-gray-200/60
        bg-white/80 backdrop-blur-md
        shadow-sm
        hover:scale-105
        active:scale-95
        focus:outline-none focus:ring-2 focus:ring-offset-2
        ${className}
      `}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-100 to-gray-300 opacity-0 transition-opacity duration-300 hover:opacity-100" />
      <div className="relative z-10 flex items-center justify-center h-full w-full">
        {isDark ? (
          <RiMoonLine className="text-yellow-500 text-xl transition-colors duration-300" />
        ) : (
          <RiSunLine className="text-orange-500 text-xl transition-colors duration-300" />
        )}
      </div>
    </button>
  );
}
