/**
 * Valida destinos internos de navegação para impedir redirecionamentos externos por parâmetros de retorno.
 *
 * @remarks
 * Contratos principais: `NEW_ATENDIMENTO_PATH`, `atendimentoDestination`, `safeReturnTo`.
 */
export const NEW_ATENDIMENTO_PATH = "/painel?secao=novo-atendimento";

export function safeReturnTo(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//"))
    return "/painel";
  return value;
}

export function atendimentoDestination(isLogged: boolean): string {
  if (isLogged) return NEW_ATENDIMENTO_PATH;
  return `/auth?returnTo=${encodeURIComponent(NEW_ATENDIMENTO_PATH)}`;
}
