/**
 * Encapsula os contratos HTTP de autenticação, sessão, logout,
 * alteração/recuperação de senha e sincroniza o estado local de CSRF.
 *
 * @remarks
 * Contratos principais: `AuthBootstrap`, `AuthResult`, `AuthStatus`,
 * `CargoSessao`, `PerfilSessaoGlobal`, `TwoFactorActivationResult`,
 * `bootstrapAuth`, `changePassword`, `getAuthStatus`, `getSession`, `login`,
 * `logout`, `register`, `requestPasswordRecovery`, `requestTwoFactorActivation`,
 * `resetPassword`, `requestTwoFactorDeactivation`,
 * `verifyTwoFactorDeactivation`, `verifyTwoFactorActivation`.
 *
 * Efeitos observáveis: requisições HTTP.
 */

import {
  adoptCsrfToken,
  apiRequest,
  ensureCsrfToken,
  resetCsrfState,
} from "./apiClient";

import type {
  Cargo,
  PerfilSessaoCompartilhado,
} from "../shared/domain/session";

export type CargoSessao = Cargo;

export type PerfilSessaoGlobal = PerfilSessaoCompartilhado;

export type AuthStatus = {
  isLogado: boolean;
};

export type AuthResult = {
  transport?: "COOKIE" | "BEARER";
  usuario?: PerfilSessaoGlobal;

  /**
   * Indica que as credenciais foram aceitas, mas o usuário
   * ainda precisa concluir a verificação em duas etapas.
   */
  requires2FA?: boolean;

  /**
   * E-mail associado à verificação 2FA.
   */
  email?: string;

  /**
   * E-mail mascarado para exibição segura na tela de verificação 2FA.
   */
  maskedEmail?: string;

  /**
   * Tempo de validade do código de verificação.
   */
  expiresInMinutes?: number;

  /**
   * Intervalo mínimo em segundos antes de permitir reenvio de código 2FA.
   */
  cooldownSeconds?: number;

  /**
   * Número máximo de tentativas permitidas para o desafio 2FA atual.
   */
  maxAttempts?: number;

  tokenType?: "Bearer";
  accessToken?: string;

  csrfHeader?: string;
  csrfCookie?: string;
  csrfToken?: string | null;
};

export type TwoFactorStatusResult = {
  active2FA: boolean;
};

/**
 * Representa a resposta dos endpoints responsáveis pela ativação da
 * Verificação em Duas Etapas dentro da conta autenticada.
 *
 * @remarks
 * `setting2FA` indica que o processo de configuração foi iniciado e
 * `active2FA` representa o estado efetivo após a confirmação ou quando o
 * backend informa que a proteção já estava ativa.
 */
export type TwoFactorActivationResult = {
  setting2FA?: boolean;
  requires2FA?: boolean;
  active2FA?: boolean;
  expiresInMinutes?: number;
  cooldownSeconds?: number;
  maxAttempts?: number;
  maskedEmail?: string;
  message?: string;
};

export type AuthBootstrap = {
  authenticated: boolean;
  usuario: PerfilSessaoGlobal | null;
};

function normalizeEmail(email: string): string {
  return email.trim().toLocaleLowerCase("pt-BR");
}

/**
 * Sincroniza o estado local de CSRF somente quando a resposta
 * representa uma autenticação efetivamente concluída.
 *
 * Uma resposta de 2FA pendente não possui sessão autenticada,
 * portanto não deve alterar o estado local de CSRF.
 */
function applyAuthResult(result: AuthResult): AuthResult {
  if (result.requires2FA) {
    return result;
  }

  if (result.transport === "COOKIE") {
    adoptCsrfToken(result.csrfToken ?? null);
  } else if (result.transport === "BEARER") {
    resetCsrfState();
  }

  return result;
}

/**
 * Realiza a primeira etapa do login.
 *
 * Quando o usuário não utiliza 2FA, a resposta contém a sessão
 * autenticada normalmente.
 *
 * Quando o 2FA está habilitado, a resposta possui:
 *
 * {
 *   requires2FA: true,
 *   email: "...",
 *   expiresInMinutes: 30
 * }
 *
 * Nesse segundo caso, ainda não existe sessão autenticada.
 */
export async function login(
  email: string,
  password: string,
): Promise<AuthResult> {
  const result = await apiRequest<AuthResult>("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email: normalizeEmail(email),
      password,
    }),
  });

  return applyAuthResult(result);
}

export async function register(payload: {
  nomeCompleto: string;
  email: string;
  password: string;
  repeatPassword: string;
}): Promise<void> {
  await apiRequest<unknown>("/auth/register", {
    method: "POST",
    body: JSON.stringify({
      ...payload,
      nomeCompleto: payload.nomeCompleto.trim(),
      email: normalizeEmail(payload.email),
    }),
  });
}

export async function getAuthStatus(): Promise<AuthStatus> {
  return apiRequest<AuthStatus>("/auth/status", {
    method: "GET",
    cache: "no-store",
  });
}

export async function getSession(): Promise<PerfilSessaoGlobal> {
  return apiRequest<PerfilSessaoGlobal>("/auth/me", {
    method: "GET",
    cache: "no-store",
  });
}

/**
 * Bootstrap único do painel.
 *
 * Quando existe sessão autenticada, prepara o CSRF antes de
 * devolver o controle aos componentes que podem executar
 * POST, PATCH ou DELETE.
 */
export async function bootstrapAuth(): Promise<AuthBootstrap> {
  const status = await getAuthStatus();

  if (!status.isLogado) {
    resetCsrfState();

    return {
      authenticated: false,
      usuario: null,
    };
  }

  const [usuario] = await Promise.all([getSession(), ensureCsrfToken(false)]);

  return {
    authenticated: true,
    usuario,
  };
}

/**
 * Logout é idempotente no backend.
 * O estado CSRF local é sempre descartado.
 */
export async function logout(): Promise<void> {
  try {
    await apiRequest<void>("/auth/logout", {
      method: "POST",
    });
  } finally {
    resetCsrfState();
  }
}

/**
 * Confirma o código da autenticação em duas etapas.
 *
 * A sessão somente será considerada autenticada depois que
 * o backend aceitar o código.
 */
export async function verifyTwoFactorCode(code: string): Promise<AuthResult> {
  const result = await apiRequest<AuthResult>("/auth/2fa/verify", {
    method: "POST",
    body: JSON.stringify({
      code: code.trim(),
    }),
  });

  return applyAuthResult(result);
}

/**
 * Solicita o reenvio de um novo código 2FA respeitando o cooldown do backend.
 */
export async function resendTwoFactorCode(): Promise<AuthResult> {
  const result = await apiRequest<AuthResult>("/auth/2fa/resend", {
    method: "POST",
  });

  return applyAuthResult(result);
}


/**
 * Consulta o estado efetivo da 2FA da conta autenticada.
 *
 * @remarks
 * Este endpoint é somente leitura e não inicia nenhum desafio nem dispara
 * mensagens de e-mail.
 */
export async function getTwoFactorStatus(): Promise<TwoFactorStatusResult> {
  return apiRequest<TwoFactorStatusResult>("/auth/2fa/status", {
    method: "GET",
    cache: "no-store",
  });
}

/**
 * Inicia a ativação da Verificação em Duas Etapas para a conta autenticada.
 *
 * @remarks
 * O backend não ativa a proteção nesta etapa. Ele somente cria o desafio
 * temporário e envia o código de confirmação para o e-mail da conta.
 *
 * Esta operação é protegida por CSRF quando o transporte atual utiliza cookie,
 * conforme a política centralizada de `apiRequest`.
 */
export async function requestTwoFactorActivation(): Promise<TwoFactorActivationResult> {
  return apiRequest<TwoFactorActivationResult>("/auth/2fa/active", {
    method: "POST",
  });
}

/**
 * Confirma o código enviado durante a ativação da Verificação em Duas Etapas.
 *
 * @remarks
 * A configuração somente deve ser considerada ativa depois que o backend
 * aceitar o código e persistir a alteração da conta.
 */
export async function verifyTwoFactorActivation(
  code: string,
): Promise<TwoFactorActivationResult> {
  return apiRequest<TwoFactorActivationResult>("/auth/2fa/active/verify", {
    method: "POST",
    body: JSON.stringify({
      code: code.trim(),
    }),
  });
}

/**
 * Inicia a desativação da Verificação em Duas Etapas para a conta autenticada.
 *
 * O backend cria um desafio temporário e envia o código para o e-mail da conta.
 * A proteção somente deixa de ficar ativa após a confirmação do código.
 */
export async function requestTwoFactorDeactivation(): Promise<TwoFactorActivationResult> {
  return apiRequest<TwoFactorActivationResult>("/auth/2fa/deactivate", {
    method: "POST",
  });
}

/**
 * Confirma o código enviado durante a desativação da Verificação em Duas Etapas.
 */
export async function verifyTwoFactorDeactivation(
  code: string,
): Promise<TwoFactorActivationResult> {
  return apiRequest<TwoFactorActivationResult>("/auth/2fa/deactivate/verify", {
    method: "POST",
    body: JSON.stringify({
      code: code.trim(),
    }),
  });
}

export async function changePassword(payload: {
  currentPassword: string;
  newPassword: string;
  repeatPassword: string;
}): Promise<AuthResult> {
  const result = await apiRequest<AuthResult>("/auth/password/change", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return applyAuthResult(result);
}

export async function requestPasswordRecovery(email: string): Promise<void> {
  await apiRequest<void>("/auth/password/forgot", {
    method: "POST",
    body: JSON.stringify({
      email: normalizeEmail(email),
    }),
  });
}

export async function resetPassword(payload: {
  token: string;
  newPassword: string;
  repeatPassword: string;
}): Promise<void> {
  await apiRequest<void>("/auth/password/reset", {
    method: "POST",
    body: JSON.stringify({
      ...payload,
      token: payload.token.trim(),
    }),
  });

  /*
   * A redefinição pública revoga sessões anteriores.
   * Não mantenha um CSRF pertencente a uma sessão
   * que deixou de existir.
   */
  resetCsrfState();
}
