// Wrapper fino sobre a API HTTP do Mercado Pago — centraliza autenticação e
// tratamento de erro para as chamadas usadas pela rota de checkout (criar
// preference) e pelo webhook (consultar status de pagamento).
// Documentação: https://www.mercadopago.com.br/developers

import type { ItemCarrinho } from '@/types/cart';
import type { DadosEntrega } from '@/types/checkout';
import { apenasNumeros } from './mascaras';

const URL_BASE_API = 'https://api.mercadopago.com';

export interface PreferenciaCriada {
  id: string;
  initPoint: string;
}

export interface PagamentoMp {
  id: number;
  status: string;
  /** id da preference que originou o pagamento, quando disponível */
  preferenceId: string | null;
}

function cabecalhos(accessToken: string): HeadersInit {
  return {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  };
}

/** Cria uma preference de pagamento no Checkout Pro a partir do carrinho e do comprador */
export async function criarPreferencia(
  accessToken: string,
  itens: ItemCarrinho[],
  comprador: DadosEntrega,
  urlBase: string
): Promise<PreferenciaCriada> {
  const corpo = {
    items: itens.map((item) => ({
      title: `${item.nome} — Tamanho ${item.tamanho}`,
      quantity: item.quantidade,
      unit_price: item.preco,
      currency_id: 'BRL',
    })),
    payer: {
      name: comprador.nome,
      identification: {
        type: 'CPF',
        number: apenasNumeros(comprador.cpf),
      },
      address: {
        zip_code: apenasNumeros(comprador.cep),
        street_name: comprador.endereco,
        street_number: comprador.numero,
      },
    },
    back_urls: {
      success: `${urlBase}/checkout/sucesso`,
      failure: `${urlBase}/checkout/falha`,
      pending: `${urlBase}/checkout/pendente`,
    },
    notification_url: `${urlBase}/api/webhooks/mercadopago`,
    auto_return: 'approved',
    statement_descriptor: 'ORKCIU',
  };

  const resposta = await fetch(`${URL_BASE_API}/checkout/preferences`, {
    method: 'POST',
    headers: cabecalhos(accessToken),
    body: JSON.stringify(corpo),
  });

  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados?.message ?? 'Não foi possível criar a preferência de pagamento.');
  }

  // init_point leva ao Checkout Pro em produção (PIX e cartão de crédito).
  // Em ambiente de testes, utilize sandbox_init_point com credenciais de teste.
  return { id: dados.id as string, initPoint: dados.init_point as string };
}

/** Mapeia o status bruto do pagamento do Mercado Pago para o nosso enum StatusPedido */
export function mapearStatusPagamento(status: string): 'PENDENTE' | 'APROVADO' | 'RECUSADO' | 'CANCELADO' {
  switch (status) {
    case 'approved':
      return 'APROVADO';
    case 'rejected':
      return 'RECUSADO';
    case 'cancelled':
    case 'refunded':
    case 'charged_back':
      return 'CANCELADO';
    default:
      return 'PENDENTE';
  }
}

/** Busca os detalhes de um pagamento pelo id (usado pelo webhook de notificação) */
export async function buscarPagamento(accessToken: string, idPagamento: string): Promise<PagamentoMp | null> {
  const resposta = await fetch(`${URL_BASE_API}/v1/payments/${idPagamento}`, {
    headers: cabecalhos(accessToken),
  });

  if (!resposta.ok) return null;

  const dados = await resposta.json();

  return {
    id: dados.id,
    status: dados.status,
    preferenceId: dados.order?.id ?? dados.preference_id ?? null,
  };
}
