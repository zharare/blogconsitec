'use client';

import { useEffect, useState } from 'react';

export function DarkModeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('familia-theme');
    const shouldDark = saved === 'dark';
    setDark(shouldDark);
    document.documentElement.classList.toggle('dark', shouldDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem('familia-theme', next ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', next);
  };

  return (
    <button
      onClick={toggle}
      className="rounded-full border border-slate-300 px-3 py-1 text-sm dark:border-zinc-700"
    >
      {dark ? '☀️ Claro' : '🌙 Oscuro'}
    </button>
  );
}
