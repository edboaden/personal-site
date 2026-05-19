"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    setDark(isDark);
  }

  if (!mounted) return <span className="inline-block w-8" aria-hidden />;

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="text-sm underline underline-offset-4 cursor-pointer bg-transparent border-0 p-0 font-[inherit] text-inherit"
    >
      {dark ? "Light" : "Dark"}
    </button>
  );
}
