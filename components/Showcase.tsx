'use client';

// Galeria editorial com fotos do produto em grid assimétrico e zoom no hover

import Image from 'next/image';
import { motion } from 'framer-motion';

const imagens = [
  {
    src: '/images/produto-frente.jpg',
    alt: 'Rash guard Orkciu — vista frontal',
    className: 'sm:col-span-2 sm:row-span-2 aspect-[3/4]',
    filtro: '',
  },
  {
    src: '/images/produto-costas.jpg',
    alt: 'Rash guard Orkciu — vista traseira',
    className: 'aspect-square',
    filtro: '',
  },
  {
    src: '/images/produto-foto-costas.jpg',
    alt: 'Foto real da Rash Guard Orkciu pendurada',
    className: 'aspect-square',
    filtro: 'grayscale',
  },
];

export default function Showcase() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold tracking-tight text-black sm:text-6xl"
        >
          Cada detalhe importa
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg"
        >
          Da costura ao acabamento, cada elemento da Orkciu é pensado para entregar performance
          sem abrir mão do visual.
        </motion.p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {imagens.map((imagem, indice) => (
            <motion.div
              key={imagem.src}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: indice * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl bg-gray-100 ${imagem.className}`}
            >
              <Image
                src={imagem.src}
                alt={imagem.alt}
                fill
                className={`object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${imagem.filtro}`}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
