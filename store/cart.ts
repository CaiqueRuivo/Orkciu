// Store global do carrinho de compras (Zustand).
// Como a loja vende um único produto, cada item é identificado pelo tamanho.

import { create } from 'zustand';
import type { ItemCarrinho } from '@/types/cart';
import type { Tamanho } from '@/types/product';

export interface EstadoCarrinho {
  itens: ItemCarrinho[];
  aberto: boolean;

  /** Adiciona um item; se o tamanho já existir no carrinho, soma a quantidade */
  adicionarItem: (item: Omit<ItemCarrinho, 'quantidade'>, quantidade?: number) => void;
  removerItem: (tamanho: Tamanho) => void;
  atualizarQuantidade: (tamanho: Tamanho, quantidade: number) => void;
  abrirCarrinho: () => void;
  fecharCarrinho: () => void;
  limparCarrinho: () => void;
}

export const useCarrinhoStore = create<EstadoCarrinho>((set, get) => ({
  itens: [],
  aberto: false,

  adicionarItem: (item, quantidade = 1) => {
    const itens = get().itens;
    const itemExistente = itens.find((i) => i.tamanho === item.tamanho);

    if (itemExistente) {
      set({
        itens: itens.map((i) =>
          i.tamanho === item.tamanho ? { ...i, quantidade: i.quantidade + quantidade } : i
        ),
      });
    } else {
      set({ itens: [...itens, { ...item, quantidade }] });
    }

    // Abre o drawer automaticamente ao adicionar um produto, conforme especificado
    set({ aberto: true });
  },

  removerItem: (tamanho) => {
    set({ itens: get().itens.filter((i) => i.tamanho !== tamanho) });
  },

  atualizarQuantidade: (tamanho, quantidade) => {
    if (quantidade < 1) return;
    set({
      itens: get().itens.map((i) => (i.tamanho === tamanho ? { ...i, quantidade } : i)),
    });
  },

  abrirCarrinho: () => set({ aberto: true }),
  fecharCarrinho: () => set({ aberto: false }),
  limparCarrinho: () => set({ itens: [] }),
}));

/** Seletor: subtotal (soma de preço × quantidade de todos os itens) */
export function selecionarSubtotal(estado: EstadoCarrinho): number {
  return estado.itens.reduce((total, item) => total + item.preco * item.quantidade, 0);
}

/** Seletor: quantidade total de peças no carrinho (para o badge do header) */
export function selecionarQuantidadeTotal(estado: EstadoCarrinho): number {
  return estado.itens.reduce((total, item) => total + item.quantidade, 0);
}
