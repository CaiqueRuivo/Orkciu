import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

// Tipografia forte e bold conforme especificado — Inter via next/font (auto-hospedada,
// sem requisições externas em runtime e com ótima performance/acessibilidade)
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Orkciu — Rash Guard Manga Longa',
  description:
    'Rash Guard Manga Longa Orkciu: material premium, design clean e conforto para alta performance dentro e fora d\'água.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-black antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />

        {/* Drawer do carrinho fica disponível em todas as páginas */}
        <CartDrawer />
      </body>
    </html>
  );
}
