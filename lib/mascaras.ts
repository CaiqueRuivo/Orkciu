// Máscaras simples de formatação para campos de formulário (CPF e CEP).
// Trabalham apenas com os dígitos numéricos digitados pelo usuário.

/** Formata progressivamente para o padrão "000.000.000-00" */
export function aplicarMascaraCpf(valor: string): string {
  return valor
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

/** Formata progressivamente para o padrão "00000-000" */
export function aplicarMascaraCep(valor: string): string {
  return valor
    .replace(/\D/g, '')
    .slice(0, 8)
    .replace(/(\d{5})(\d)/, '$1-$2');
}

/** Remove qualquer caractere não numérico (usado antes de enviar ao backend) */
export function apenasNumeros(valor: string): string {
  return valor.replace(/\D/g, '');
}
