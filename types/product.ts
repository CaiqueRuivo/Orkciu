// Tipos relacionados ao produto (catálogo)

export type Tamanho = 'P' | 'M' | 'G';

export interface ImagemProduto {
  src: string;
  alt: string;
}

export interface MedidaTamanho {
  tamanho: Tamanho;
  torax: string;
  cintura: string;
  comprimento: string;
}

export interface Produto {
  id: string;
  nome: string;
  marca: string;
  preco: number;
  descricao: string;
  imagens: ImagemProduto[];
  tamanhos: Tamanho[];
  guiaDeMedidas: MedidaTamanho[];
}
