// Tipos relacionados ao carrinho de compras

import type { Tamanho } from './product';

export interface ItemCarrinho {
  produtoId: string;
  nome: string;
  imagem: string;
  preco: number;
  tamanho: Tamanho;
  quantidade: number;
}
