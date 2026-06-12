// Integração com o ViaCEP para auto-preenchimento de endereço a partir do CEP.
// Documentação: https://viacep.com.br/

import { apenasNumeros } from './mascaras';

interface RespostaViaCep {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

export interface EnderecoViaCep {
  logradouro: string;
  bairro: string;
  cidade: string;
  estado: string;
}

/**
 * Busca o endereço correspondente a um CEP.
 * Retorna `null` quando o CEP é inválido, não existe ou a busca falha
 * — o formulário simplesmente mantém os campos editáveis manualmente.
 */
export async function buscarEnderecoPorCep(cep: string): Promise<EnderecoViaCep | null> {
  const cepLimpo = apenasNumeros(cep);
  if (cepLimpo.length !== 8) return null;

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
    if (!resposta.ok) return null;

    const dados: RespostaViaCep = await resposta.json();
    if (dados.erro) return null;

    return {
      logradouro: dados.logradouro,
      bairro: dados.bairro,
      cidade: dados.localidade,
      estado: dados.uf,
    };
  } catch {
    return null;
  }
}
