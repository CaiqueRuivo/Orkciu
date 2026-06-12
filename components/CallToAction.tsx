'use client';

// Seção de chamada final em fundo preto, com textura sutil, antes do footer

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div className="bg-noise pointer-events-none absolute inset-0 mix-blend-overlay" />

      <div className="relative mx-auto max-w-5xl px-6 py-24 text-center lg:py-32">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
        >
          Pronto para se mover
          <br />
          sem limites?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-md text-base leading-relaxed text-gray-400 sm:text-lg"
        >
          Conheça a Rash Guard Orkciu e leve performance, conforto e estilo para o seu dia a dia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link
            href="/produto"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-white px-9 py-4 text-sm font-semibold uppercase tracking-wide text-black transition-colors hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Ver Produto
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
