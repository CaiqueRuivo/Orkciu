'use client';

import { useEffect } from 'react';
import { useCarrinhoStore } from '@/store/cart';
import StatusPagamento from '@/components/StatusPagamento';

/** Página de retorno do Mercado Pago para pagamentos aprovados (back_urls.success) */
export default function CheckoutSucessoPage() {
  const limparCarrinho = useCarrinhoStore((estado) => estado.limparCarrinho);

  // Esvazia o carrinho assim que o pagamento é confirmado
  useEffect(() => {
    limparCarrinho();
  }, [limparCarrinho]);

  return (
    <StatusPagamento
      titulo="Pagamento aprovado!"
      descricao="Recebemos o seu pedido com sucesso. Em breve você receberá os detalhes de envio no seu e-mail. Obrigado por comprar com a Orkciu."
    />
  );
}
