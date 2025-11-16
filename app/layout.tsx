import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gita: Essence & Everyday',
  description: 'Chapter-wise, multilingual Bhagavad Gita with audio and daily quote',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
