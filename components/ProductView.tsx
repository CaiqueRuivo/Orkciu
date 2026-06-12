'use client';

import { useState } from 'react';
import type { Produto, Tamanho } from '@/types/product';
import { useCarrinhoStore } from '@/store/cart';
import { formatarPreco } from '@/lib/format';
import ProductGallery from './ProductGallery';
import SizeSelector from './SizeSelector';
import Botao from './ui/Botao';

interface PropsVisaoProduto {
  produto: Produto;
}

/** Orquestra a página do produto: galeria, seleção de tamanho, descrição e adicionar ao carrinho */
export default function ProductView({ produto }: PropsVisaoProduto) {
  const [tamanhoSelecionado, setTamanhoSelecionado] = useState<Tamanho | null>(null);
  const [exibirAvisoTamanho, setExibirAvisoTamanho] = useState(false);
  const adicionarItem = useCarrinhoStore((estado) => estado.adicionarItem);

  function aoSelecionarTamanho(tamanho: Tamanho) {
    setTamanhoSelecionado(tamanho);
    setExibirAvisoTamanho(false);
  }

  function aoClicarAdicionar() {
    if (!tamanhoSelecionado) {
      setExibirAvisoTamanho(true);
      return;
    }

    adicionarItem({
      produtoId: produto.id,
      nome: produto.nome,
      imagem: produto.imagens[0].src,
      preco: produto.preco,
      tamanho: tamanhoSelecionado,
    });
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <ProductGallery imagens={produto.imagens} />

        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
            {produto.marca}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
            {produto.nome}
          </h1>
          <p className="mt-4 text-2xl font-bold text-black">{formatarPreco(produto.preco)}</p>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-gray-600">{produto.descricao}</p>

          <div className="mt-8 border-t border-gray-200 pt-8">
            <SizeSelector
              tamanhos={produto.tamanhos}
              selecionado={tamanhoSelecionado}
              aoSelecionar={aoSelecionarTamanho}
              guiaDeMedidas={produto.guiaDeMedidas}
            />
            {exibirAvisoTamanho && (
              <p className="mt-3 text-sm font-medium text-red-600">
                Selecione um tamanho antes de adicionar ao carrinho.
              </p>
            )}
          </div>

          <Botao tamanho="blocoResponsivo" onClick={aoClicarAdicionar} className="mt-8">
            Adicionar ao Carrinho
          </Botao>
        </div>
      </div>
    </div>
  );
}
