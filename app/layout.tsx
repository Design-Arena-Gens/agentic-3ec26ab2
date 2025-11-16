import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Luxury Watch Editorial',
  description: 'Warm cinematic editorial of a luxury watch scene',
  openGraph: {
    title: 'Luxury Watch Editorial',
    description: 'Warm cinematic editorial of a luxury watch scene',
    images: [
      {
        url: 'https://source.unsplash.com/1200x630/?luxury%20watch%20whiskey%20marble%20table',
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
