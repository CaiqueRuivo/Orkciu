export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-lg font-extrabold tracking-[0.15em] text-black">ORKCIU</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-500">
            Rash guards desenvolvidas para quem leva performance, conforto e estilo a sério —
            dentro e fora d&apos;água.
          </p>
        </div>

        <div className="text-sm text-gray-500">
          <p className="font-semibold text-black">Pagamento seguro</p>
          <p className="mt-2">PIX e cartão de crédito via Mercado Pago</p>
          <p className="mt-6 text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Orkciu. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
