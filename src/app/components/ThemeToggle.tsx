import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);
  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setDark((d) => !d)}
      className="text-xs px-2 py-1 rounded border border-neutral-600 hover:bg-neutral-700"
    >
      {dark ? 'Dark' : 'Light'}
    </button>
  );
}
