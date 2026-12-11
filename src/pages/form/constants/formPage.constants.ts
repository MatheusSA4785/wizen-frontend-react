/**
 * Centraliza constantes e metadados estáveis usados pelo fluxo de form Page.
 *
 * @remarks
 * Contratos principais: `ACCEPT_ARQUIVOS`, `FORM_INICIAL`, `MAX_ARQUIVO_BYTES`, `MAX_TOTAL_ARQUIVOS_BYTES`, `ROTAS_FORM`, `TIPOS_APARELHO`, `TIPOS_MIME_ARQUIVO_PERMITIDOS`.
 */
import type { FormularioAtendimento } from "../types/formPage.types";

export const FORM_INICIAL: FormularioAtendimento = {
  nomeCompleto: "",
  cpf: "",
  tipoAparelho: "",
  numeroDeSerie: "",
  tituloProblema: "",
  descricaoProblema: "",
};

export const TIPOS_APARELHO = [
  { valor: "CELULAR", rotulo: "Celular" },
  { valor: "NOTEBOOK", rotulo: "Notebook" },
  { valor: "COMPUTADOR", rotulo: "Computador" },
  { valor: "MONITOR", rotulo: "Monitor" },
  { valor: "IMPRESSORA", rotulo: "Impressora" },
  { valor: "TABLET", rotulo: "Tablet" },
  { valor: "OUTRO", rotulo: "Outro" },
] as const;

export const MAX_ARQUIVO_BYTES = 50 * 1024 * 1024;
export const MAX_TOTAL_ARQUIVOS_BYTES = 250 * 1024 * 1024;
export const TIPOS_MIME_ARQUIVO_PERMITIDOS = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "video/mp4",
  "video/webm",
] as const;

export const ACCEPT_ARQUIVOS = TIPOS_MIME_ARQUIVO_PERMITIDOS.join(",");

export const ROTAS_FORM = {
  login: "/auth",
  painel: "/painel",
} as const;
