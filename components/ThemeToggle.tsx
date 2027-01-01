"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }

  return (
    <button
      type="button"
      data-magnetic
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
    >
      <Moon className="moon-icon" size={16} aria-hidden="true" />
      <Sun className="sun-icon" size={16} aria-hidden="true" />
    </button>
  );
}
