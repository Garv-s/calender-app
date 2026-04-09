import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Interactive Calendar Component',
  description: 'A polished, interactive React calendar component.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
