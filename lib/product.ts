// Dados estáticos do produto único da loja: a Rash Guard Manga Longa Orkciu.
// Como há apenas um modelo à venda, mantemos os dados aqui em vez de buscar
// de um CMS/banco — facilita a manutenção e evita complexidade desnecessária.

import type { Produto } from '@/types/product';

export const produto: Produto = {
  id: 'rash-guard-manga-longa',
  nome: 'Rash Guard Manga Longa',
  marca: 'Orkciu',
  preco: 149.99,
  descricao:
    'Desenvolvida para quem exige performance dentro e fora d\'água, a Rash Guard Manga Longa ' +
    'Orkciu une tecido de secagem rápida, proteção solar e um caimento ergonômico que acompanha ' +
    'cada movimento. Costuras planas evitam atrito, enquanto o design minimalista garante um visual ' +
    'limpo tanto no treino quanto no dia a dia.',
  imagens: [
    { src: '/images/produto-frente.jpg', alt: 'Rash guard Orkciu — vista frontal' },
    { src: '/images/produto-costas.jpg', alt: 'Rash guard Orkciu — vista das costas' },
    { src: '/images/produto-detalhe.jpg', alt: 'Rash guard Orkciu — foto real do tecido e acabamento' },
  ],
  tamanhos: ['P', 'M', 'G'],
  guiaDeMedidas: [
    { tamanho: 'P', torax: '88 – 94 cm', cintura: '74 – 80 cm', comprimento: '68 cm' },
    { tamanho: 'M', torax: '95 – 101 cm', cintura: '81 – 87 cm', comprimento: '70 cm' },
    { tamanho: 'G', torax: '102 – 108 cm', cintura: '88 – 94 cm', comprimento: '72 cm' },
  ],
};
