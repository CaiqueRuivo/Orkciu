// Rota de servidor que cria uma "preference" no Mercado Pago Checkout Pro e
// grava o cliente/pedido no banco (status inicial: PENDENTE — a confirmação
// definitiva chega pelo webhook em /api/webhooks/mercadopago).
// O Access Token é privado e por isso essa chamada precisa acontecer no servidor
// (nunca no client) — veja MERCADOPAGO_ACCESS_TOKEN em .env.example.

import { NextRequest, NextResponse } from 'next/server';
import type { ItemCarrinho } from '@/types/cart';
import type { DadosEntrega } from '@/types/checkout';
import { criarPreferencia } from '@/lib/mercadopago';
import { apenasNumeros } from '@/lib/mascaras';
import { prisma } from '@/lib/prisma';

interface CorpoRequisicaoCheckout {
  itens: ItemCarrinho[];
  comprador: DadosEntrega;
}

function calcularSubtotal(itens: ItemCarrinho[]): number {
  return itens.reduce((total, item) => total + item.preco * item.quantidade, 0);
}

async function registrarPedido(itens: ItemCarrinho[], comprador: DadosEntrega, preferenceId: string) {
  const cliente = await prisma.cliente.upsert({
    where: { cpf: apenasNumeros(comprador.cpf) },
    update: { nome: comprador.nome },
    create: { nome: comprador.nome, cpf: apenasNumeros(comprador.cpf) },
  });

  await prisma.pedido.create({
    data: {
      clienteId: cliente.id,
      itens: itens as unknown as object,
      subtotal: calcularSubtotal(itens),
      cep: apenasNumeros(comprador.cep),
      endereco: comprador.endereco,
      numero: comprador.numero,
      complemento: comprador.complemento || null,
      bairro: comprador.bairro,
      cidade: comprador.cidade,
      estado: comprador.estado,
      mpPreferenceId: preferenceId,
    },
  });
}

export async function POST(requisicao: NextRequest) {
  const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;

  if (!accessToken) {
    return NextResponse.json(
      { erro: 'Mercado Pago não configurado. Defina MERCADOPAGO_ACCESS_TOKEN no arquivo .env.' },
      { status: 500 }
    );
  }

  let corpo: CorpoRequisicaoCheckout;
  try {
    corpo = await requisicao.json();
  } catch {
    return NextResponse.json({ erro: 'Requisição inválida.' }, { status: 400 });
  }

  const { itens, comprador } = corpo;

  if (!itens?.length) {
    return NextResponse.json({ erro: 'O carrinho está vazio.' }, { status: 400 });
  }

  // URL pública usada para montar as back_urls e o webhook de notificação.
  // Em produção, configure NEXT_PUBLIC_SITE_URL na Vercel.
  const urlBase = process.env.NEXT_PUBLIC_SITE_URL ?? requisicao.nextUrl.origin;

  try {
    const preferencia = await criarPreferencia(accessToken, itens, comprador, urlBase);

    // Falha ao gravar o pedido não deve impedir o cliente de pagar — registramos
    // o erro e seguimos; o webhook ainda confirma o pagamento do lado do Mercado Pago.
    try {
      await registrarPedido(itens, comprador, preferencia.id);
    } catch (erroPersistencia) {
      console.error('Falha ao gravar o pedido no banco:', erroPersistencia);
    }

    return NextResponse.json({ initPoint: preferencia.initPoint });
  } catch (erro) {
    const mensagem = erro instanceof Error ? erro.message : 'Falha ao se comunicar com o Mercado Pago.';
    return NextResponse.json({ erro: mensagem }, { status: 502 });
  }
}
