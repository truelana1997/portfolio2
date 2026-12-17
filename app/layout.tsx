import type { Metadata } from 'next';
import { Archivo, Newsreader } from 'next/font/google';
import './globals.css';

// Self-hosted at build time by next/font, so the static export carries the
// files and the browser makes no request to Google. The `wdth` axis is loaded
// deliberately: the display face is set wide, which is most of its character.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-display',
  display: 'swap'
});

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-text',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'Lana Bachaliashvili — Selected work',
  description: 'A project-first portfolio by Lana Bachaliashvili.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${newsreader.variable}`}>
      <body>{children}</body>
    </html>
  );
}
