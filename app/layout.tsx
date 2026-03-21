import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Product Audit Sprint — Tich Labs',
  description: 'Get your early-stage product unstuck with a 3-5 day product audit sprint',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
