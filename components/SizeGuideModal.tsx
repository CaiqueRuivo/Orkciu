'use client';

import { useEffect } from 'react';
import type { MedidaTamanho } from '@/types/product';
import { IconeFechar } from './icons';

interface PropsModalGuia {
  aberto: boolean;
  aoFechar: () => void;
  medidas: MedidaTamanho[];
}

/** Modal com a tabela de medidas de cada tamanho disponível */
export default function SizeGuideModal({ aberto, aoFechar, medidas }: PropsModalGuia) {
  // Fecha com Esc e bloqueia o scroll da página enquanto o modal está aberto
  useEffect(() => {
    if (!aberto) return;

    function aoPressionarTecla(evento: KeyboardEvent) {
      if (evento.key === 'Escape') aoFechar();
    }

    document.addEventListener('keydown', aoPressionarTecla);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', aoPressionarTecla);
      document.body.style.overflow = '';
    };
  }, [aberto, aoFechar]);

  if (!aberto) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <button
        type="button"
        aria-label="Fechar guia de medidas"
        onClick={aoFechar}
        className="absolute inset-0 bg-black/40"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-guia-medidas"
        className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="titulo-guia-medidas" className="text-xl font-extrabold tracking-tight text-black">
            Guia de medidas
          </h2>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar"
            className="text-gray-400 transition-colors hover:text-black"
          >
            <IconeFechar className="h-6 w-6" />
          </button>
        </div>

        <p className="mt-2 text-sm text-gray-500">
          Medidas aproximadas, em centímetros. Em caso de dúvida entre dois tamanhos, recomendamos
          escolher o maior.
        </p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[360px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500">
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Tamanho
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Tórax
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Cintura
                </th>
                <th scope="col" className="py-3 font-semibold">
                  Comprimento
                </th>
              </tr>
            </thead>
            <tbody>
              {medidas.map((linha) => (
                <tr key={linha.tamanho} className="border-b border-gray-100 last:border-0">
                  <td className="py-3 pr-4 font-bold text-black">{linha.tamanho}</td>
                  <td className="py-3 pr-4 text-gray-600">{linha.torax}</td>
                  <td className="py-3 pr-4 text-gray-600">{linha.cintura}</td>
                  <td className="py-3 text-gray-600">{linha.comprimento}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
