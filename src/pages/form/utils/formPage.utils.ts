/**
 * Reúne funções utilitárias e normalizações usadas pelo domínio de form Page.
 *
 * @remarks
 * Contratos principais: `cpfValido`, `formatarBytes`, `formatarCpf`, `selecionarArquivosValidos`, `somenteDigitos`. Efeitos observáveis: processamento de arquivos/FormData.
 */
import {
  MAX_ARQUIVO_BYTES,
  MAX_TOTAL_ARQUIVOS_BYTES,
  TIPOS_MIME_ARQUIVO_PERMITIDOS,
} from "../constants/formPage.constants";
import type { ResultadoSelecaoArquivos } from "../types/formPage.types";

export function somenteDigitos(valor: string): string {
  return valor.replace(/\D/g, "");
}

export function formatarCpf(valor: string): string {
  const digitos = somenteDigitos(valor).slice(0, 11);

  return digitos
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1-$2");
}

export function cpfValido(valor: string): boolean {
  const cpf = somenteDigitos(valor);
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
  const calcular = (limite: number): number => {
    let soma = 0;
    for (let i = 0; i < limite; i += 1) soma += Number(cpf[i]) * (limite + 1 - i);
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };
  return calcular(9) === Number(cpf[9]) && calcular(10) === Number(cpf[10]);
}

export function formatarBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;

  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;

  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

function chaveArquivo(arquivo: File): string {
  return `${arquivo.name}:${arquivo.size}:${arquivo.lastModified}`;
}

export function selecionarArquivosValidos(
  atuais: File[],
  novos: File[],
): ResultadoSelecaoArquivos {
  const mapa = new Map(
    atuais.map((arquivo) => [chaveArquivo(arquivo), arquivo]),
  );
  const rejeitados: string[] = [];

  for (const arquivo of novos) {
    if (arquivo.size > MAX_ARQUIVO_BYTES) {
      rejeitados.push(
        `${arquivo.name}: excede o limite de ${formatarBytes(MAX_ARQUIVO_BYTES)}.`,
      );
      continue;
    }

    const tipoPermitido = TIPOS_MIME_ARQUIVO_PERMITIDOS.includes(
      arquivo.type as (typeof TIPOS_MIME_ARQUIVO_PERMITIDOS)[number],
    );

    if (!tipoPermitido) {
      rejeitados.push(
        `${arquivo.name}: formato não permitido. Use JPG, PNG, GIF, MP4 ou WebM.`,
      );
      continue;
    }

    mapa.set(chaveArquivo(arquivo), arquivo);
  }

  const arquivos = Array.from(mapa.values());
  const total = arquivos.reduce((soma, arquivo) => soma + arquivo.size, 0);

  if (total > MAX_TOTAL_ARQUIVOS_BYTES) {
    return {
      arquivos: atuais,
      rejeitados: [
        ...rejeitados,
        `O total dos anexos não pode ultrapassar ${formatarBytes(MAX_TOTAL_ARQUIVOS_BYTES)}.`,
      ],
    };
  }

  return { arquivos, rejeitados };
}
