'use client';

import { useState } from 'react';
import { useCarrinhoStore, selecionarSubtotal } from '@/store/cart';
import { formatarPreco } from '@/lib/format';
import AddressForm from '@/components/AddressForm';
import { BotaoLink } from '@/components/ui/Botao';
import { IconeAlerta } from '@/components/icons';
import type { DadosEntrega } from '@/types/checkout';

export default function CheckoutPage() {
  const itens = useCarrinhoStore((estado) => estado.itens);
  const subtotal = useCarrinhoStore(selecionarSubtotal);

  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function aoEnviarEndereco(dadosEntrega: DadosEntrega) {
    setErro(null);
    setCarregando(true);

    try {
      const resposta = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itens, comprador: dadosEntrega }),
      });

      const dados = await resposta.json();

      if (!resposta.ok || !dados.initPoint) {
        throw new Error(dados?.erro ?? 'Não foi possível iniciar o pagamento.');
      }

      // Redireciona para o Checkout Pro do Mercado Pago (PIX e cartão de crédito)
      window.location.href = dados.initPoint as string;
    } catch {
      setErro('Não foi possível iniciar o pagamento agora. Tente novamente em instantes.');
      setCarregando(false);
    }
  }

  if (itens.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight text-black">
          Seu carrinho está vazio
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-500">
          Adicione uma Rash Guard Orkciu ao carrinho antes de finalizar a compra.
        </p>
        <BotaoLink href="/produto" className="mt-8">
          Ver Produto
        </BotaoLink>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
      <h1 className="text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
        Finalizar compra
      </h1>
      <p className="mt-2 text-sm text-gray-500">
        Preencha os dados de entrega para prosseguir com o pagamento via Mercado Pago.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
        <div>
          <h2 className="text-lg font-bold text-black">Endereço de entrega</h2>
          <div className="mt-6">
            <AddressForm aoEnviar={aoEnviarEndereco} carregando={carregando} />
            {erro && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
              >
                <IconeAlerta className="mt-0.5 h-5 w-5 flex-shrink-0" />
                <p>{erro}</p>
              </div>
            )}
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-black">Resumo do pedido</h2>

          <ul className="mt-6 space-y-4">
            {itens.map((item) => (
              <li key={item.tamanho} className="flex items-center justify-between gap-4 text-sm">
                <span className="text-gray-600">
                  {item.nome} · {item.tamanho} × {item.quantidade}
                </span>
                <span className="whitespace-nowrap font-semibold text-black">
                  {formatarPreco(item.preco * item.quantidade)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-6">
            <span className="text-sm text-gray-500">Subtotal</span>
            <span className="text-lg font-bold text-black">{formatarPreco(subtotal)}</span>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-gray-400">
            Pagamento processado com segurança pelo Mercado Pago — aceita PIX e cartão de crédito.
          </p>
        </aside>
      </div>
    </div>
  );
}
