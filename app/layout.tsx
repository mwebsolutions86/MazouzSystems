import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/ui/Navigation';
import { Scene } from '@/components/webgl/Scene';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'MAZOUZ SYSTEMS | Ingénierie Digitale d\'Élite',
  description: 'Domination Marché, Infrastructures Scalables, Ingénierie de la Performance.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-black text-white antialiased selection:bg-[#00FF8F] selection:text-black">
        <Scene />
        <Navigation />
        <main className="relative z-10 w-full h-full pointer-events-none">
          {children}
        </main>
      </body>
    </html>
  );
}
