import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Providers } from '@/components/Providers';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Familia Consitec',
  description: 'Archivo familiar privado'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-6 animate-in fade-in duration-300">{children}</main>
        <Providers />
      </body>
    </html>
  );
}
