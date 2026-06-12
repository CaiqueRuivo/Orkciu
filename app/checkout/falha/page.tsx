import StatusPagamento from '@/components/StatusPagamento';

/** Página de retorno do Mercado Pago para pagamentos recusados/cancelados (back_urls.failure) */
export default function CheckoutFalhaPage() {
  return (
    <StatusPagamento
      titulo="Não foi possível concluir o pagamento"
      descricao="Algo deu errado durante o pagamento. Seu carrinho continua salvo — você pode voltar e tentar novamente."
    />
  );
}
