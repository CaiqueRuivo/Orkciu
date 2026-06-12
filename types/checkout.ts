// Tipos relacionados ao formulário de checkout / endereço de entrega

export interface DadosEntrega {
  nome: string;
  cpf: string;
  cep: string;
  endereco: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  estado: string;
}
