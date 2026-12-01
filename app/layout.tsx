import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Calendario de Adviento 2026',
  description: 'Cada día, una canción, una oración y un pequeño gesto para acercarnos a Jesús.',
  openGraph: { title: 'Calendario de Adviento 2026', description: 'Cada día, una puerta. Cada puerta, un encuentro con Jesús.', type: 'website' },
  manifest: '/manifest.webmanifest', icons: {icon:'/icons/advent-mark.svg',apple:'/icons/icon-192.png'},
};
export const viewport: Viewport = { themeColor: '#080F20', width: 'device-width', initialScale: 1 };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="es"><body>{children}</body></html>}
