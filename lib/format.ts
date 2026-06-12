// Funções utilitárias de formatação

/** Formata um número como moeda brasileira (ex.: 149.99 -> "R$ 149,99") */
export function formatarPreco(valor: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}
