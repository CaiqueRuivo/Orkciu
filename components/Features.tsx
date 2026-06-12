'use client';

// Seção de "pilares" da marca, exibida logo abaixo do Hero na home.
// Blocos alternam entre fundo branco e preto para dar ritmo editorial.

import { motion } from 'framer-motion';

const pilares = [
  {
    titulo: 'Material premium',
    descricao:
      'Tecido de secagem rápida com proteção UV, leve e resistente para uso intenso dentro e fora d\'água.',
  },
  {
    titulo: 'Design exclusivo',
    descricao:
      'Visual marcante e atemporal, pensado para acompanhar você do treino ao dia a dia sem perder identidade.',
  },
  {
    titulo: 'Conforto total',
    descricao:
      'Costuras planas e caimento ergonômico que acompanham cada movimento sem restringir.',
  },
];

export default function Features() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 pt-20 lg:pt-28">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold tracking-tight text-black sm:text-6xl"
        >
          Por que Orkciu
        </motion.h2>
      </div>

      <div className="mt-12 lg:mt-16">
        {pilares.map((pilar, indice) => {
          const escuro = indice % 2 === 1;

          return (
            <div
              key={pilar.titulo}
              className={escuro ? 'border-t border-gray-800 bg-black text-white' : 'border-t border-gray-200 bg-white text-black'}
            >
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
                className="mx-auto grid max-w-7xl items-center gap-6 px-6 py-14 md:grid-cols-[auto,1fr] md:gap-16 lg:py-20"
              >
                <span
                  className={
                    'text-7xl font-extrabold leading-none tracking-tighter sm:text-8xl lg:text-9xl ' +
                    (escuro ? 'text-gray-700' : 'text-gray-200')
                  }
                >
                  0{indice + 1}
                </span>

                <div>
                  <h3 className="text-2xl font-bold sm:text-4xl">{pilar.titulo}</h3>
                  <p
                    className={
                      'mt-4 max-w-xl text-base leading-relaxed sm:text-lg ' +
                      (escuro ? 'text-gray-400' : 'text-gray-600')
                    }
                  >
                    {pilar.descricao}
                  </p>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
