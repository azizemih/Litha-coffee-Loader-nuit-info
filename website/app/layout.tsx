import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'litha-coffee-loader — Faites couler le café, pas les performances',
  description:
    'Un loader JavaScript qui remplit un verre de café pendant le chargement de votre application : latte, cappuccino, espresso ou café long. Sans dépendance, accessible, publié sur npm.',
};

export const viewport: Viewport = {
  themeColor: '#0f5a3a',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
