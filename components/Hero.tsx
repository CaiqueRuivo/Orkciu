'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BotaoLink } from './ui/Botao';

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Progresso do scroll ao longo de toda a altura do Hero
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // A foto do produto "gira" em 3D conforme a página é rolada
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, -10]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const translateY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0.3]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-gray-200 bg-white"
    >
      <div className="mx-auto grid min-h-[92vh] max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28 lg:gap-24">
        <div className="order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500"
          >
            Orkciu — Rash Guard
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-6xl font-extrabold leading-[0.95] tracking-tight text-black sm:text-7xl lg:text-8xl"
          >
            Proteção
            <br />
            e estilo em
            <br />
            <span className="text-gray-300">movimento.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 max-w-md text-base leading-relaxed text-gray-600 lg:text-lg"
          >
            Manga longa, tecido de alta performance e design minimalista para quem não abre mão
            de conforto — na água, na areia ou na rua.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <BotaoLink href="/produto" className="mt-10">
              Ver Produto
            </BotaoLink>
          </motion.div>
        </div>

        <div className="order-1 md:order-2" style={{ perspective: '1600px' }}>
          <motion.div
            style={{ rotateY, rotateX, scale, y: translateY, opacity, transformStyle: 'preserve-3d' }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-gray-100 shadow-2xl shadow-black/10"
          >
            <Image
              src="/images/produto-hero.jpg"
              alt="Rash guard Orkciu em destaque, vista em perspectiva"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </motion.div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gray-400 md:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Role</span>
        <span className="h-10 w-px bg-gray-300" />
      </motion.div>
    </section>
  );
}
