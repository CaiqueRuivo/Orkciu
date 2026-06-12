// Webhook de notificações do Mercado Pago — fonte confiável do status do
// pagamento (ao contrário do redirect para /checkout/sucesso, que só indica
// para onde o cliente foi enviado, não se o pagamento foi de fato aprovado).
// Configuração: a URL é enviada como `notification_url` ao criar a preference,
// em lib/mercadopago.ts. Documentação: https://www.mercadopago.com.br/developers

import { NextRequest, NextResponse } from 'next/server';
import { buscarPagamento, mapearStatusPagamento } from '@/lib/mercadopago';
import { prisma } from '@/lib/prisma';

interface NotificacaoMp {
  type?: string;
  data?: { id?: string };
}

export async function POST(requisicao: NextRequest) {
  const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;

  // Sempre respondemos 200 — é o que o Mercado Pago espera para não reenviar a
  // notificação repetidamente. Erros são apenas registrados no servidor.
  if (!accessToken) {
    console.error('Webhook do Mercado Pago recebido, mas MERCADOPAGO_ACCESS_TOKEN não está configurado.');
    return NextResponse.json({ recebido: true });
  }

  let notificacao: NotificacaoMp;
  try {
    notificacao = await requisicao.json();
  } catch {
    return NextResponse.json({ recebido: true });
  }

  if (notificacao.type !== 'payment' || !notificacao.data?.id) {
    return NextResponse.json({ recebido: true });
  }

  try {
    const pagamento = await buscarPagamento(accessToken, notificacao.data.id);
    if (!pagamento?.preferenceId) {
      return NextResponse.json({ recebido: true });
    }

    await prisma.pedido.updateMany({
      where: { mpPreferenceId: pagamento.preferenceId },
      data: {
        status: mapearStatusPagamento(pagamento.status),
        mpPaymentId: String(pagamento.id),
      },
    });
  } catch (erro) {
    console.error('Falha ao processar notificação do Mercado Pago:', erro);
  }

  return NextResponse.json({ recebido: true });
}
