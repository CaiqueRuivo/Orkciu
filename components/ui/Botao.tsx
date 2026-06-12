// Botão de ação principal do site — pílula preta com texto branco em caixa alta.
// Centraliza o estilo que estava repetido em Hero, CartDrawer, StatusPagamento,
// AddressForm, ProductView e na página de checkout.

import Link from 'next/link';
import type { ButtonHTMLAttributes, ComponentProps } from 'react';

type Tamanho = 'padrao' | 'compacto' | 'bloco' | 'blocoResponsivo';

const classesBase =
  'inline-flex items-center justify-center rounded-full bg-black text-sm font-semibold ' +
  'uppercase tracking-wide text-white transition-colors hover:bg-gray-800 ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ' +
  'disabled:cursor-not-allowed disabled:opacity-50';

const classesPorTamanho: Record<Tamanho, string> = {
  padrao: 'px-9 py-4',
  compacto: 'px-7 py-3',
  bloco: 'w-full py-4',
  blocoResponsivo: 'w-full py-4 sm:w-auto sm:px-12',
};

function montarClasses(tamanho: Tamanho, className?: string): string {
  return `${classesBase} ${classesPorTamanho[tamanho]} ${className ?? ''}`.trim();
}

interface PropsBotaoLink extends Omit<ComponentProps<typeof Link>, 'className'> {
  tamanho?: Tamanho;
  className?: string;
}

/** Variante em formato de link — navega para `href` mantendo o visual do botão */
export function BotaoLink({ tamanho = 'padrao', className, ...props }: PropsBotaoLink) {
  return <Link className={montarClasses(tamanho, className)} {...props} />;
}

interface PropsBotao extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  tamanho?: Tamanho;
  className?: string;
}

/** Variante em formato de botão — para ações no client (submit, onClick) */
export default function Botao({ tamanho = 'padrao', className, type = 'button', ...props }: PropsBotao) {
  return <button type={type} className={montarClasses(tamanho, className)} {...props} />;
}
