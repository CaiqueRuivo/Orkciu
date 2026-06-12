import { BotaoLink } from './ui/Botao';

interface PropsStatusPagamento {
  titulo: string;
  descricao: string;
}

/** Layout compartilhado pelas páginas de retorno do Mercado Pago (sucesso/falha/pendente) */
export default function StatusPagamento({ titulo, descricao }: PropsStatusPagamento) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight text-black">{titulo}</h1>
      <p className="mt-3 text-sm leading-relaxed text-gray-500">{descricao}</p>
      <BotaoLink href="/" className="mt-8">
        Voltar para a loja
      </BotaoLink>
    </div>
  );
}
