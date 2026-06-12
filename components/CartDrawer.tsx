'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { useCarrinhoStore, selecionarSubtotal } from '@/store/cart';
import { formatarPreco } from '@/lib/format';
import { IconeFechar, IconeMais, IconeMenos } from './icons';
import { BotaoLink } from './ui/Botao';

/** Drawer lateral do carrinho — abre automaticamente ao adicionar um item */
export default function CartDrawer() {
  const aberto = useCarrinhoStore((estado) => estado.aberto);
  const itens = useCarrinhoStore((estado) => estado.itens);
  const subtotal = useCarrinhoStore(selecionarSubtotal);
  const fecharCarrinho = useCarrinhoStore((estado) => estado.fecharCarrinho);
  const atualizarQuantidade = useCarrinhoStore((estado) => estado.atualizarQuantidade);
  const removerItem = useCarrinhoStore((estado) => estado.removerItem);

  // Fecha o drawer com a tecla Esc e bloqueia o scroll da página enquanto aberto
  useEffect(() => {
    if (!aberto) return;

    function aoPressionarTecla(evento: KeyboardEvent) {
      if (evento.key === 'Escape') fecharCarrinho();
    }

    document.addEventListener('keydown', aoPressionarTecla);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', aoPressionarTecla);
      document.body.style.overflow = '';
    };
  }, [aberto, fecharCarrinho]);

  return (
    <>
      {/* Overlay escurecido */}
      <div
        onClick={fecharCarrinho}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          aberto ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Painel lateral */}
      <aside
        aria-hidden={!aberto}
        aria-label="Carrinho de compras"
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          aberto ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
          <h2 className="text-lg font-extrabold tracking-tight text-black">
            Seu carrinho {itens.length > 0 && `(${itens.length})`}
          </h2>
          <button
            type="button"
            onClick={fecharCarrinho}
            aria-label="Fechar carrinho"
            className="rounded-full text-gray-400 transition-colors hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <IconeFechar className="h-6 w-6" />
          </button>
        </div>

        {itens.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="text-base font-semibold text-black">Seu carrinho está vazio</p>
            <p className="mt-2 max-w-xs text-sm text-gray-500">
              Adicione uma Rash Guard Orkciu ao carrinho para continuar.
            </p>
            <BotaoLink href="/produto" tamanho="compacto" onClick={fecharCarrinho} className="mt-6">
              Ver Produto
            </BotaoLink>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              {itens.map((item) => (
                <li key={item.tamanho} className="flex gap-4">
                  <div className="relative h-28 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100">
                    <Image
                      src={item.imagem}
                      alt={item.nome}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-black">{item.nome}</p>
                        <p className="mt-0.5 text-xs uppercase tracking-wide text-gray-500">
                          Tamanho {item.tamanho}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removerItem(item.tamanho)}
                        className="rounded-sm text-xs font-medium text-gray-400 transition-colors hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                      >
                        Remover
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-full border border-gray-300">
                        <button
                          type="button"
                          onClick={() => atualizarQuantidade(item.tamanho, item.quantidade - 1)}
                          disabled={item.quantidade <= 1}
                          aria-label="Diminuir quantidade"
                          className="flex h-8 w-8 items-center justify-center rounded-l-full text-black transition-colors hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:opacity-30"
                        >
                          <IconeMenos className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold text-black">
                          {item.quantidade}
                        </span>
                        <button
                          type="button"
                          onClick={() => atualizarQuantidade(item.tamanho, item.quantidade + 1)}
                          aria-label="Aumentar quantidade"
                          className="flex h-8 w-8 items-center justify-center rounded-r-full text-black transition-colors hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                        >
                          <IconeMais className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-black">
                        {formatarPreco(item.preco * item.quantidade)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-gray-200 px-6 py-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Subtotal</span>
                <span className="text-lg font-bold text-black">{formatarPreco(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-gray-400">Frete calculado na próxima etapa.</p>

              <BotaoLink href="/checkout" tamanho="bloco" onClick={fecharCarrinho} className="mt-6">
                Finalizar Compra
              </BotaoLink>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
