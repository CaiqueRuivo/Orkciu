// Faixa de texto com rolagem horizontal infinita, usada para reforçar
// atributos da marca entre seções da home

const itens = ['PERFORMANCE', 'PROTEÇÃO UV', 'CONFORTO TOTAL', 'SECAGEM RÁPIDA', 'DESIGN EXCLUSIVO'];

export default function Marquee() {
  const conteudo = (
    <span className="flex items-center gap-10 pr-10">
      {itens.map((item) => (
        <span key={item} className="flex items-center gap-10">
          <span className="text-sm font-extrabold uppercase tracking-[0.3em]">{item}</span>
          <span className="text-lg text-gray-500" aria-hidden="true">
            ◆
          </span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="overflow-hidden border-y border-gray-800 bg-black py-4 text-white" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {conteudo}
        {conteudo}
      </div>
    </div>
  );
}
