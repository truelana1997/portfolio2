import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Lana Bachaliashvili — Selected work',
  description: 'A project-first portfolio by Lana Bachaliashvili.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
