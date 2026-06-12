'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { buscarEnderecoPorCep } from '@/lib/viacep';
import { aplicarMascaraCep, aplicarMascaraCpf } from '@/lib/mascaras';
import Botao from './ui/Botao';
import { IconeCarregando } from './icons';
import type { DadosEntrega } from '@/types/checkout';

interface PropsFormularioEndereco {
  aoEnviar: (dados: DadosEntrega) => void;
  carregando?: boolean;
}

const estadoInicial: DadosEntrega = {
  nome: '',
  cpf: '',
  cep: '',
  endereco: '',
  numero: '',
  complemento: '',
  bairro: '',
  cidade: '',
  estado: '',
};

const classeCampo =
  'w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-black placeholder:text-gray-400 transition-colors focus:border-black focus:outline-none focus:ring-1 focus:ring-black';

/** Formulário de endereço de entrega com auto-preenchimento de CEP via ViaCEP */
export default function AddressForm({ aoEnviar, carregando }: PropsFormularioEndereco) {
  const [dados, setDados] = useState<DadosEntrega>(estadoInicial);
  const [buscandoCep, setBuscandoCep] = useState(false);
  const [cepNaoEncontrado, setCepNaoEncontrado] = useState(false);

  function atualizarCampo<C extends keyof DadosEntrega>(campo: C, valor: DadosEntrega[C]) {
    setDados((atual) => ({ ...atual, [campo]: valor }));
  }

  async function aoSairDoCampoCep() {
    setCepNaoEncontrado(false);
    setBuscandoCep(true);

    const endereco = await buscarEnderecoPorCep(dados.cep);

    if (endereco) {
      setDados((atual) => ({
        ...atual,
        endereco: endereco.logradouro || atual.endereco,
        bairro: endereco.bairro || atual.bairro,
        cidade: endereco.cidade || atual.cidade,
        estado: endereco.estado || atual.estado,
      }));
    } else {
      setCepNaoEncontrado(true);
    }

    setBuscandoCep(false);
  }

  function aoSubmeter(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    aoEnviar(dados);
  }

  return (
    <form onSubmit={aoSubmeter} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Campo rotulo="Nome completo" htmlFor="nome">
          <input
            id="nome"
            name="nome"
            required
            autoComplete="name"
            value={dados.nome}
            onChange={(e) => atualizarCampo('nome', e.target.value)}
            placeholder="Seu nome completo"
            className={classeCampo}
          />
        </Campo>

        <Campo rotulo="CPF" htmlFor="cpf">
          <input
            id="cpf"
            name="cpf"
            required
            inputMode="numeric"
            autoComplete="off"
            value={dados.cpf}
            onChange={(e) => atualizarCampo('cpf', aplicarMascaraCpf(e.target.value))}
            placeholder="000.000.000-00"
            className={classeCampo}
          />
        </Campo>
      </div>

      <div className="grid gap-6 sm:grid-cols-[180px_1fr]">
        <Campo rotulo="CEP" htmlFor="cep" ajuda={mensagemCep(buscandoCep, cepNaoEncontrado)}>
          <div className="relative">
            <input
              id="cep"
              name="cep"
              required
              inputMode="numeric"
              autoComplete="postal-code"
              value={dados.cep}
              onChange={(e) => atualizarCampo('cep', aplicarMascaraCep(e.target.value))}
              onBlur={aoSairDoCampoCep}
              placeholder="00000-000"
              className={`${classeCampo} ${buscandoCep ? 'pr-10' : ''}`}
            />
            {buscandoCep && (
              <IconeCarregando className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            )}
          </div>
        </Campo>

        <Campo rotulo="Endereço" htmlFor="endereco">
          <input
            id="endereco"
            name="endereco"
            required
            autoComplete="address-line1"
            value={dados.endereco}
            onChange={(e) => atualizarCampo('endereco', e.target.value)}
            placeholder="Rua, avenida..."
            className={classeCampo}
          />
        </Campo>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <Campo rotulo="Número" htmlFor="numero">
          <input
            id="numero"
            name="numero"
            required
            autoComplete="address-line2"
            value={dados.numero}
            onChange={(e) => atualizarCampo('numero', e.target.value)}
            placeholder="123"
            className={classeCampo}
          />
        </Campo>

        <Campo rotulo="Complemento" htmlFor="complemento" opcional>
          <input
            id="complemento"
            name="complemento"
            value={dados.complemento}
            onChange={(e) => atualizarCampo('complemento', e.target.value)}
            placeholder="Apto, bloco..."
            className={classeCampo}
          />
        </Campo>

        <Campo rotulo="Bairro" htmlFor="bairro">
          <input
            id="bairro"
            name="bairro"
            required
            value={dados.bairro}
            onChange={(e) => atualizarCampo('bairro', e.target.value)}
            placeholder="Bairro"
            className={classeCampo}
          />
        </Campo>
      </div>

      <div className="grid gap-6 sm:grid-cols-[1fr_120px]">
        <Campo rotulo="Cidade" htmlFor="cidade">
          <input
            id="cidade"
            name="cidade"
            required
            autoComplete="address-level2"
            value={dados.cidade}
            onChange={(e) => atualizarCampo('cidade', e.target.value)}
            placeholder="Cidade"
            className={classeCampo}
          />
        </Campo>

        <Campo rotulo="Estado" htmlFor="estado">
          <input
            id="estado"
            name="estado"
            required
            maxLength={2}
            autoComplete="address-level1"
            value={dados.estado}
            onChange={(e) => atualizarCampo('estado', e.target.value.toUpperCase())}
            placeholder="UF"
            className={`${classeCampo} uppercase`}
          />
        </Campo>
      </div>

      <Botao type="submit" tamanho="blocoResponsivo" disabled={carregando}>
        {carregando ? 'Redirecionando para o pagamento…' : 'Ir para o pagamento'}
      </Botao>
    </form>
  );
}

function mensagemCep(buscando: boolean, naoEncontrado: boolean): string | undefined {
  if (buscando) return 'Buscando endereço pelo CEP…';
  if (naoEncontrado) return 'CEP não encontrado — preencha o endereço manualmente.';
  return undefined;
}

interface PropsCampo {
  rotulo: string;
  htmlFor: string;
  opcional?: boolean;
  ajuda?: string;
  children: ReactNode;
}

function Campo({ rotulo, htmlFor, opcional, ajuda, children }: PropsCampo) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="text-sm font-medium text-black">
        {rotulo}
        {opcional && <span className="ml-1 font-normal text-gray-400">(opcional)</span>}
      </span>
      <span className="mt-2 block">{children}</span>
      {ajuda && <span className="mt-1.5 block text-xs text-gray-500">{ajuda}</span>}
    </label>
  );
}
