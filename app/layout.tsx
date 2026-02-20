import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tesla Optimus Gen 3 — The Machine That Walks Among Us',
  description:
    'Experience the Tesla Optimus Gen 3 humanoid robot. 50 actuators, 22 degrees of freedom. The future is physical.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
