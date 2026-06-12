'use client';

import Link from 'next/link';
import { useCarrinhoStore, selecionarQuantidadeTotal } from '@/store/cart';
import { IconeSacola } from './icons';

export default function Header() {
  const abrirCarrinho = useCarrinhoStore((estado) => estado.abrirCarrinho);
  const quantidadeTotal = useCarrinhoStore(selecionarQuantidadeTotal);

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl font-extrabold tracking-[0.15em] text-black">
          ORKCIU
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
          <Link
            href="/"
            className="rounded-sm transition-colors hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            Início
          </Link>
          <Link
            href="/produto"
            className="rounded-sm transition-colors hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            Produto
          </Link>
        </nav>

        <button
          type="button"
          onClick={abrirCarrinho}
          aria-label="Abrir carrinho de compras"
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-black transition-colors hover:border-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          <IconeSacola className="h-5 w-5" />
          {quantidadeTotal > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] font-semibold text-white">
              {quantidadeTotal}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
