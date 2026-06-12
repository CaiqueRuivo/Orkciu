'use client';

import { useState } from 'react';
import type { MedidaTamanho, Tamanho } from '@/types/product';
import SizeGuideModal from './SizeGuideModal';

interface PropsSeletorTamanho {
  tamanhos: Tamanho[];
  selecionado: Tamanho | null;
  aoSelecionar: (tamanho: Tamanho) => void;
  guiaDeMedidas: MedidaTamanho[];
}

/** Seletor de tamanho (P/M/G) com atalho para abrir o guia de medidas em modal */
export default function SizeSelector({
  tamanhos,
  selecionado,
  aoSelecionar,
  guiaDeMedidas,
}: PropsSeletorTamanho) {
  const [guiaAberto, setGuiaAberto] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-black">Tamanho</span>
        <button
          type="button"
          onClick={() => setGuiaAberto(true)}
          className="text-sm font-medium text-gray-500 underline-offset-4 transition-colors hover:text-black hover:underline"
        >
          Guia de medidas
        </button>
      </div>

      <div className="mt-3 flex gap-3" role="group" aria-label="Selecione o tamanho">
        {tamanhos.map((tamanho) => (
          <button
            key={tamanho}
            type="button"
            onClick={() => aoSelecionar(tamanho)}
            aria-pressed={selecionado === tamanho}
            className={`flex h-12 w-16 items-center justify-center rounded-full border text-sm font-semibold transition-colors ${
              selecionado === tamanho
                ? 'border-black bg-black text-white'
                : 'border-gray-300 text-black hover:border-black'
            }`}
          >
            {tamanho}
          </button>
        ))}
      </div>

      <SizeGuideModal aberto={guiaAberto} aoFechar={() => setGuiaAberto(false)} medidas={guiaDeMedidas} />
    </div>
  );
}
