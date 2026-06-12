import StatusPagamento from '@/components/StatusPagamento';

/** Página de retorno do Mercado Pago para pagamentos em análise (back_urls.pending) */
export default function CheckoutPendentePage() {
  return (
    <StatusPagamento
      titulo="Pagamento em análise"
      descricao="Seu pagamento está sendo processado pelo Mercado Pago. Assim que for aprovado, enviaremos uma confirmação por e-mail."
    />
  );
}
