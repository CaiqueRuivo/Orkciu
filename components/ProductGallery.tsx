'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { ImagemProduto } from '@/types/product';

interface PropsGaleria {
  imagens: ImagemProduto[];
}

/** Galeria com imagem principal em destaque e miniaturas selecionáveis (frente/costas/detalhe) */
export default function ProductGallery({ imagens }: PropsGaleria) {
  const [indiceAtivo, setIndiceAtivo] = useState(0);
  const imagemAtiva = imagens[indiceAtivo];

  return (
    <div>
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gray-100">
        <Image
          src={imagemAtiva.src}
          alt={imagemAtiva.alt}
          fill
          priority
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        {imagens.map((imagem, indice) => (
          <button
            key={imagem.src}
            type="button"
            onClick={() => setIndiceAtivo(indice)}
            aria-label={`Mostrar imagem: ${imagem.alt}`}
            aria-current={indice === indiceAtivo}
            className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-gray-100 transition-colors ${
              indice === indiceAtivo ? 'border-black' : 'border-transparent hover:border-gray-300'
            }`}
          >
            <Image src={imagem.src} alt={imagem.alt} fill className="object-cover" sizes="160px" />
          </button>
        ))}
      </div>
    </div>
  );
}
