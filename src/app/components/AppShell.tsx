import { Link, NavLink } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import { WebsocketIndicator } from './WebsocketIndicator';
import { ReactNode } from 'react';
import { clsx } from 'clsx';

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/live', label: 'Live' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/violations', label: 'Violations' },
  { to: '/vehicles', label: 'Vehicles' },
  { to: '/policy', label: 'Policy' },
  { to: '/settings', label: 'Settings' },
  { to: '/audit', label: 'Audit' }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-60 hidden md:flex flex-col border-r border-neutral-700/50 bg-neutral-900/70 backdrop-blur-xl">
        <div className="px-4 py-4 font-semibold tracking-wide text-primary-400">AI Traffic</div>
        <nav className="flex-1 space-y-1 px-2">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                clsx(
                  'block rounded px-3 py-2 text-sm transition-colors',
                  isActive
                    ? 'bg-primary-600/20 text-primary-300'
                    : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
                )
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 flex items-center gap-2 text-xs text-neutral-400">
          <WebsocketIndicator />
          <ThemeToggle />
        </div>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="md:hidden flex items-center justify-between px-3 py-2 border-b border-neutral-800 bg-neutral-900/60 backdrop-blur-lg">
          <Link to="/" className="font-semibold text-primary-400">
            AI Traffic
          </Link>
          <div className="flex gap-3 items-center">
            <WebsocketIndicator />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 p-4 space-y-4">{children}</main>
        <footer className="text-xs text-neutral-500 px-4 py-2 border-t border-neutral-800">
          Demo only. Real deployment must comply with local privacy & data protection laws.
        </footer>
      </div>
    </div>
  );
}
