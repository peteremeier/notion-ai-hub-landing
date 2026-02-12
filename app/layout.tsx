import type { Metadata } from 'next';
import { LanguageProvider } from '@/contexts/LanguageContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nexus – Your Notion Workspace, Supercharged',
  description:
    'Nexus connects Notion, Gmail and AI into one unified productivity hub. Open source, self-hosted, full data control.',
  openGraph: {
    title: 'Nexus – Your Notion Workspace, Supercharged',
    description:
      'Nexus connects Notion, Gmail and AI into one unified productivity hub. Open source, self-hosted, full data control.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
