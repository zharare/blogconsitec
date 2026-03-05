import Link from 'next/link';
import { DarkModeToggle } from './DarkModeToggle';

const links = [
  { href: '/blog', label: 'Blog' },
  { href: '/cumples', label: 'Cumples' },
  { href: '/integrantes', label: 'Integrantes' }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-black/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <div>
          <h1 className="text-2xl font-bold">Familia Consitec</h1>
          <nav className="mt-2 flex gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1 text-sm font-medium hover:bg-slate-100 dark:hover:bg-zinc-900"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <DarkModeToggle />
      </div>
    </header>
  );
}
