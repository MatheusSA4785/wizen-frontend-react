/**
 * Adapta o transporte HTTP genérico do Requesitor ao contrato da API WIZEN.
 *
 * @remarks
 * O transporte propriamente dito fica em Requesitor.ts. Este módulo mantém as
 * responsabilidades específicas da aplicação:
 * - envelope de resposta WIZEN;
 * - erros HTTP de domínio do frontend;
 * - bootstrap, sincronização preventiva e renovação de CSRF;
 * - retry único e controlado somente em rejeição HTTP confirmada de CSRF;
 * - helpers públicos utilizados pelas páginas e services;
 * - downloads binários no formato esperado pelo restante do frontend.
 *
 * Contratos públicos preservados:
 * `API_URL`,
 * `ApiHttpError`,
 * `ApiNetworkError`,
 * `adoptCsrfToken`,
 * `apiBlob`,
 * `apiRequest`,
 * `ensureCsrfToken`,
 * `isConflict`,
 * `isCsrfError`,
 * `isNotFound`,
 * `isSessionError`,
 * `resetCsrfState`.
 */

import {
  RequesitorNetworkError,
  requesitor,
  type RequesitorResponseType,
  type RequesitorResult,
} from "./Requesitor";

export { API_URL } from "./Requesitor";

/* ============================================================
 * ERROS HTTP
 * ============================================================ */

/**
 * Representa uma falha de transporte percebida pelas camadas da aplicação.
 *
 * Diferente de ApiHttpError, significa que uma Response HTTP utilizável não
 * foi recebida.
 */
export class ApiNetworkError extends Error {
  readonly cause?: unknown;

  constructor(
    message = "Não foi possível conectar ao servidor. Verifique se o sistema está disponível e tente novamente.",
    cause?: unknown,
  ) {
    super(message);
    this.name = "ApiNetworkError";
    this.cause = cause;
    Object.setPrototypeOf(this, ApiNetworkError.prototype);
  }
}

/** Representa uma resposta HTTP não bem-sucedida. */
export class ApiHttpError extends Error {
  readonly status: number;
  readonly payload: unknown;
  readonly retryAfterSeconds?: number;

  constructor(
    status: number,
    message: string,
    payload?: unknown,
    retryAfterSeconds?: number,
  ) {
    super(message);
    this.name = "ApiHttpError";
    this.status = status;
    this.payload = payload;
    this.retryAfterSeconds = retryAfterSeconds;
    Object.setPrototypeOf(this, ApiHttpError.prototype);
  }
}

/* ============================================================
 * ENVELOPES DE RESPOSTA
 * ============================================================ */

/** Contrato legado mantido temporariamente para compatibilidade. */
type LegacyEnvelope<T> = {
  status?: string | number;
  message?: string | null;
  data?: T;
  serverError?: boolean;
  isServerError?: boolean;
};

/** Envelope atual do WIZEN Permissions. */
type ActionEnvelope<T> = {
  response?: {
    isError?: boolean;
    text?: string | null;
    messageError?: string | null;
    action_name?: string | null;
    action_cancel?: boolean;
    data?: T;
  };
};

/** Resultado interno de uma única tentativa WIZEN. */
type RequestResult = {
  response: Response;
  body: unknown;
  csrfTokenUsed: string | null;
};

/** Contrato retornado pelo endpoint GET /auth/csrf. */
type CsrfBootstrap = {
  token: string;
  headerName?: string;
  parameterName?: string;
  cookieName?: string;
};

/* ============================================================
 * CONFIGURAÇÃO
 * ============================================================ */

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);
const CSRF_HEADER_NAME = "X-CSRF-Token";
const CSRF_COOKIE_NAME = "WIZEN-XSRF-TOKEN";

/**
 * Rotas mutáveis explicitamente dispensadas da proteção CSRF.
 *
 * Essas rotas fazem bootstrap/autenticação pública e não devem exigir um token
 * que ainda não existe.
 */
const CSRF_EXEMPT_PATHS = new Set([
  "/auth/login",
  "/auth/2fa/verify",
  "/auth/2fa/resend",
  "/auth/register",
  "/auth/logout",
  "/auth/password/forgot",
  "/auth/password/reset",
]);

/* ============================================================
 * ESTADO CSRF
 * ============================================================ */

/**
 * Fonte local do token CSRF utilizado nos headers.
 *
 * O token é obtido do JSON retornado pelo backend em /auth/csrf ou diretamente
 * na resposta de autenticação por meio de adoptCsrfToken.
 */
let csrfTokenCache: string | null = null;

/** Mutex de bootstrap CSRF para impedir chamadas concorrentes. */
let csrfBootstrapPromise: Promise<string | null> | null = null;

/**
 * Lê o valor atual do cookie `WIZEN-XSRF-TOKEN` diretamente do navegador.
 *
 * @remarks
 * No modelo double-submit cookie (`CookieCsrfTokenRepository.withHttpOnlyFalse()`),
 * o cookie do navegador é a fonte de verdade enviada no header `Cookie`. Ler o
 * cookie diretamente evita que `csrfTokenCache` em memória fique dessincronizado
 * após rotações, requisições concorrentes ou múltiplas abas.
 */
function readCsrfCookie(): string | null {
  if (typeof document === "undefined" || typeof document.cookie !== "string") {
    return null;
  }

  const prefix = `${CSRF_COOKIE_NAME}=`;
  const entries = document.cookie.split(";");
  for (const entry of entries) {
    const trimmed = entry.trim();
    if (!trimmed.startsWith(prefix)) {
      continue;
    }
    const rawValue = trimmed.slice(prefix.length).trim();
    if (!rawValue) {
      return null;
    }
    try {
      const decoded = decodeURIComponent(rawValue).trim();
      return decoded || null;
    } catch {
      return rawValue;
    }
  }

  return null;
}

/** Instala um token CSRF entregue por outro fluxo, como login. */
export function adoptCsrfToken(token: string | null | undefined): void {
  if (typeof token === "string" && token.trim()) {
    csrfTokenCache = token.trim();
    return;
  }

  csrfTokenCache = null;
}

/** Descarta totalmente o estado CSRF local. */
export function resetCsrfState(): void {
  csrfTokenCache = null;
  csrfBootstrapPromise = null;
}

/**
 * Invalida somente o token armazenado.
 *
 * @remarks
 * A invalidação não executa nenhuma nova requisição e não repete operações
 * mutáveis. Ela apenas impede que uma tentativa posterior reutilize um token
 * que possa ter ficado dessincronizado em relação ao cookie mantido pelo
 * backend.
 */
function invalidateCsrfToken(): void {
  csrfTokenCache = null;
}

/* ============================================================
 * UTILITÁRIOS DE REQUISIÇÃO
 * ============================================================ */

/** Obtém o método HTTP normalizado. */
function methodOf(init: RequestInit): string {
  return (init.method ?? "GET").toUpperCase();
}

/** Retorna apenas o caminho sem query string. */
function pathOnly(path: string): string {
  const question = path.indexOf("?");
  return question >= 0 ? path.slice(0, question) : path;
}

/** Determina se a requisição exige CSRF. */
function requiresCsrf(path: string, method: string): boolean {
  return MUTATING_METHODS.has(method) && !CSRF_EXEMPT_PATHS.has(pathOnly(path));
}

/** Identifica FormData sem depender apenas do tipo estático. */
function isFormDataBody(
  body: BodyInit | null | undefined,
): body is FormData {
  return typeof FormData !== "undefined" && body instanceof FormData;
}

/** Determina se o corpo deve receber application/json automaticamente. */
function shouldDefaultToJson(
  init: RequestInit,
  formDataBody: boolean,
): boolean {
  if (init.body == null || formDataBody) {
    return false;
  }

  return typeof init.body === "string";
}

/* ============================================================
 * MENSAGENS E ENVELOPES
 * ============================================================ */

/** Extrai uma mensagem humana do envelope de resposta. */
function messageFrom(body: unknown, fallback: string): string {
  if (body && typeof body === "object") {
    if ("response" in body) {
      const response = (body as ActionEnvelope<unknown>).response;
      const message = response?.messageError;

      if (typeof message === "string" && message.trim()) {
        return message.trim();
      }
    }

    if ("message" in body) {
      const message = (body as { message?: unknown }).message;

      if (typeof message === "string" && message.trim()) {
        return message.trim();
      }
    }
  }

  return fallback;
}

/** Extrai o payload funcional da resposta WIZEN ou do contrato legado. */
function unwrap<T>(body: unknown): T {
  if (body && typeof body === "object") {
    if ("response" in body) {
      const response = (body as ActionEnvelope<T>).response;

      if (response && "data" in response) {
        return response.data as T;
      }
    }

    if ("data" in body) {
      return (body as LegacyEnvelope<T>).data as T;
    }
  }

  return body as T;
}

/** Extrai o tempo de espera em segundos do header Retry-After ou do payload. */
function parseRetryAfterSeconds(
  response: Response,
  body: unknown,
): number | undefined {
  const header = response.headers?.get("Retry-After")?.trim();

  if (header) {
    if (/^\d+$/.test(header)) {
      const parsed = Number.parseInt(header, 10);
      if (Number.isFinite(parsed) && parsed > 0) {
        return parsed;
      }
    } else {
      const targetMs = Date.parse(header);
      if (Number.isFinite(targetMs)) {
        const deltaSeconds = Math.ceil((targetMs - Date.now()) / 1000);
        if (deltaSeconds > 0) {
          return deltaSeconds;
        }
      }
    }
  }

  const data = unwrap<unknown>(body);
  if (data && typeof data === "object" && "retryAfterSeconds" in data) {
    const raw = (data as { retryAfterSeconds?: unknown }).retryAfterSeconds;
    if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) {
      return Math.ceil(raw);
    }
  }

  return undefined;
}

/** Identifica especificamente uma rejeição CSRF (por mensagem ou dessincronização de cookie). */
function isCsrfFailure(
  status: number,
  body: unknown,
  csrfTokenUsed?: string | null,
): boolean {
  if (status !== 403) {
    return false;
  }

  const message = messageFrom(body, "").toLocaleLowerCase("pt-BR");
  if (message.includes("csrf")) {
    return true;
  }

  const cookieToken = readCsrfCookie();
  return Boolean(cookieToken && csrfTokenUsed && cookieToken !== csrfTokenUsed);
}

/* ============================================================
 * TRANSPORTE
 * ============================================================ */

/**
 * Converte falhas do Requesitor para o contrato público do apiClient.
 *
 * Nenhuma Response HTTP é convertida em ApiNetworkError; somente falhas reais
 * de transporte chegam a este ponto.
 */
async function executeRequest(
  path: string,
  init: RequestInit,
  accept: string,
  csrfToken: string | null,
  responseType: RequesitorResponseType = "auto",
): Promise<RequesitorResult<unknown>> {
  const formDataBody = isFormDataBody(init.body);
  const includeJsonContentType = shouldDefaultToJson(init, formDataBody);
  const headers = buildHeaders(
    init,
    accept,
    csrfToken,
    includeJsonContentType,
  );

  try {
    return await requesitor.request(path, {
      ...init,
      headers,
      responseType,
      errorResponseType: "auto",
    });
  } catch (error) {
    if (
      typeof DOMException !== "undefined" &&
      error instanceof DOMException &&
      error.name === "AbortError"
    ) {
      throw error;
    }

    if (error instanceof RequesitorNetworkError) {
      throw new ApiNetworkError(undefined, error);
    }

    throw error;
  }
}

/* ============================================================
 * BOOTSTRAP CSRF
 * ============================================================ */

/** Solicita ao backend um token CSRF válido. */
async function fetchFreshCsrfToken(): Promise<string | null> {
  let result: RequesitorResult<unknown>;

  try {
    result = await requesitor.request("/auth/csrf", {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
      responseType: "auto",
      errorResponseType: "auto",
    });
  } catch (error) {
    if (error instanceof RequesitorNetworkError) {
      throw new ApiNetworkError(undefined, error);
    }

    throw error;
  }

  const { response, body } = result;

  if (!response.ok) {
    const fallback =
      `Não foi possível preparar a conexão segura (${response.status}). Tente novamente.`;

    throw new ApiHttpError(
      response.status,
      messageFrom(body, fallback),
      body,
      parseRetryAfterSeconds(response, body),
    );
  }

  const csrf = unwrap<CsrfBootstrap>(body);
  const token = csrf?.token?.trim();

  if (!token) {
    throw new ApiHttpError(
      500,
      "Não foi possível preparar a conexão segura. Tente novamente.",
      body,
    );
  }

  csrfTokenCache = token;
  return token;
}

/** Obtém um CSRF válido utilizando um mutex global. */
export async function ensureCsrfToken(
  forceRefresh = false,
): Promise<string | null> {
  if (!forceRefresh && csrfTokenCache) {
    return csrfTokenCache;
  }

  if (csrfBootstrapPromise) {
    return csrfBootstrapPromise;
  }

  csrfBootstrapPromise = fetchFreshCsrfToken().finally(() => {
    csrfBootstrapPromise = null;
  });

  return csrfBootstrapPromise;
}

/** Recupera uma rejeição CSRF utilizando o token mais recente disponível. */
async function recoverCsrfToken(
  failedToken: string | null,
): Promise<string | null> {
  const cookieToken = readCsrfCookie();
  if (cookieToken && cookieToken !== failedToken) {
    csrfTokenCache = cookieToken;
    return cookieToken;
  }

  if (csrfTokenCache && csrfTokenCache !== failedToken) {
    return csrfTokenCache;
  }

  invalidateCsrfToken();
  return ensureCsrfToken(true);
}

/* ============================================================
 * HEADERS
 * ============================================================ */

/** Monta os headers finais da requisição WIZEN. */
function buildHeaders(
  init: RequestInit,
  accept: string,
  csrfToken: string | null,
  includeJsonContentType: boolean,
): Headers {
  const headers = new Headers(init.headers);
  const formDataBody = isFormDataBody(init.body);

  if (!headers.has("Accept")) {
    headers.set("Accept", accept);
  }

  if (formDataBody) {
    /** O navegador precisa gerar o boundary de multipart/form-data. */
    headers.delete("Content-Type");
  } else if (includeJsonContentType && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  /** O apiClient continua sendo a autoridade do header CSRF. */
  if (csrfToken) {
    headers.set(CSRF_HEADER_NAME, csrfToken);
  } else {
    headers.delete(CSRF_HEADER_NAME);
  }

  return headers;
}

/* ============================================================
 * RESOLUÇÃO DO TOKEN
 * ============================================================ */

/**
 * Resolve o token CSRF que será utilizado por uma operação.
 *
 * @remarks
 * Reaproveita o token armazenado em `csrfTokenCache` (obtido via bootstrap ou
 * `adoptCsrfToken`) para evitar requisições redundantes a `GET /auth/csrf` em
 * cada mutação. O refresh forçado ocorre somente no retry único e controlado de
 * uma resposta HTTP 403 confirmada como falha CSRF.
 *
 * Essa sincronização nunca repete automaticamente operações que falharam no
 * transporte (`ApiNetworkError`), pois o backend pode ter processado a
 * requisição antes de a resposta ser perdida.
 */
async function resolveCsrfToken(
  path: string,
  method: string,
  preferredToken?: string | null,
): Promise<string | null> {
  if (!requiresCsrf(path, method)) {
    return null;
  }

  if (preferredToken) {
    return preferredToken;
  }

  const cookieToken = readCsrfCookie();
  if (cookieToken) {
    csrfTokenCache = cookieToken;
    return cookieToken;
  }

  return ensureCsrfToken(false);
}

/* ============================================================
 * REQUEST ÚNICO
 * ============================================================ */

/** Executa uma única tentativa HTTP sem retry. */
async function requestOnce(
  path: string,
  init: RequestInit,
  preferredCsrfToken?: string | null,
  accept = "application/json",
  responseType: RequesitorResponseType = "auto",
): Promise<RequestResult> {
  const method = methodOf(init);
  const csrfToken = await resolveCsrfToken(
    path,
    method,
    preferredCsrfToken,
  );

  const result = await executeRequest(
    path,
    {
      ...init,
      method,
      credentials: "include",
    },
    accept,
    csrfToken,
    responseType,
  );

  return {
    response: result.response,
    body: result.body,
    csrfTokenUsed: csrfToken,
  };
}

/* ============================================================
 * API REQUEST
 * ============================================================ */

/**
 * Executa uma requisição HTTP convencional.
 *
 * Antes de qualquer operação mutável protegida, o token CSRF é sincronizado
 * com o backend. Em uma rejeição HTTP 403 confirmada como CSRF, o token é
 * renovado e a operação é repetida uma única vez.
 *
 * Falhas de transporte (`ApiNetworkError`) nunca provocam retry automático,
 * pois não é possível saber se a operação chegou a ser executada no backend.
 * O Requesitor em si também nunca aplica retry.
 */
export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const method = methodOf(init);
  const protectedMutation = requiresCsrf(path, method);

  let result: RequestResult;

  try {
    result = await requestOnce(path, init);
  } catch (error) {
    /**
     * Uma falha de transporte não informa se o backend executou ou não a
     * operação. Por isso, POST/PUT/PATCH/DELETE nunca são repetidos
     * automaticamente após ApiNetworkError.
     *
     * O token local é apenas invalidado para que uma eventual tentativa manual
     * posterior sincronize novamente o CSRF antes de enviar outra operação.
     */
    if (protectedMutation && error instanceof ApiNetworkError) {
      invalidateCsrfToken();
    }

    throw error;
  }

  if (
    protectedMutation &&
    isCsrfFailure(result.response.status, result.body, result.csrfTokenUsed)
  ) {
    const recoveredToken = await recoverCsrfToken(
      result.csrfTokenUsed,
    );

    if (recoveredToken) {
      result = await requestOnce(
        path,
        init,
        recoveredToken,
      );
    }
  }

  const { response, body } = result;

  if (!response.ok) {
    const fallback =
      response.status >= 500
        ? "O serviço está temporariamente indisponível. Tente novamente."
        : `Não foi possível concluir a solicitação (${response.status}).`;

    throw new ApiHttpError(
      response.status,
      messageFrom(body, fallback),
      body,
      parseRetryAfterSeconds(response, body),
    );
  }

  if (response.status === 204 || response.status === 205) {
    return undefined as T;
  }

  return unwrap<T>(body);
}

/* ============================================================
 * API BLOB
 * ============================================================ */

/**
 * Executa uma requisição cujo resultado funcional deve ser tratado como Blob.
 *
 * O mesmo Requesitor é utilizado. Respostas de erro continuam sendo lidas em
 * modo automático para que mensagens JSON do backend não sejam perdidas.
 */
export async function apiBlob(
  path: string,
  init: RequestInit = {},
): Promise<{
  blob: Blob;
  contentType: string;
  disposition: string | null;
  contentRange: string | null;
}> {
  const method = methodOf(init);
  const protectedMutation = requiresCsrf(path, method);

  let result: RequestResult;

  try {
    result = await requestOnce(
      path,
      init,
      undefined,
      "*/*",
      "blob",
    );
  } catch (error) {
    /**
     * A mesma política das requisições JSON é aplicada aos transportes
     * binários: falha de rede invalida o cache CSRF, mas nunca provoca retry
     * automático de uma operação mutável.
     */
    if (protectedMutation && error instanceof ApiNetworkError) {
      invalidateCsrfToken();
    }

    throw error;
  }

  if (
    protectedMutation &&
    isCsrfFailure(result.response.status, result.body, result.csrfTokenUsed)
  ) {
    const recoveredToken = await recoverCsrfToken(
      result.csrfTokenUsed,
    );

    if (recoveredToken) {
      result = await requestOnce(
        path,
        init,
        recoveredToken,
        "*/*",
        "blob",
      );
    }
  }

  const { response, body } = result;

  if (!response.ok) {
    throw new ApiHttpError(
      response.status,
      messageFrom(
        body,
        `Não foi possível obter o arquivo (${response.status}).`,
      ),
      body,
      parseRetryAfterSeconds(response, body),
    );
  }

  const contentType =
    response.headers.get("content-type") ?? "application/octet-stream";

  let blob: Blob;

  if (body instanceof Blob) {
    blob = body;
  } else if (body instanceof ArrayBuffer) {
    blob = new Blob([body], { type: contentType });
  } else if (typeof body === "string") {
    blob = new Blob([body], { type: contentType });
  } else if (body == null) {
    blob = new Blob([], { type: contentType });
  } else {
    blob = new Blob([JSON.stringify(body)], { type: contentType });
  }

  return {
    blob,
    contentType,
    disposition: response.headers.get("content-disposition"),
    contentRange: response.headers.get("content-range"),
  };
}

/* ============================================================
 * HELPERS PÚBLICOS DE ERRO
 * ============================================================ */

/** Verifica se o erro representa uma falha CSRF. */
export function isCsrfError(error: unknown): boolean {
  return (
    error instanceof ApiHttpError &&
    error.status === 403 &&
    error.message.toLocaleLowerCase("pt-BR").includes("csrf")
  );
}

/** Verifica se a sessão não é mais válida. */
export function isSessionError(error: unknown): boolean {
  return error instanceof ApiHttpError && error.status === 401;
}

/** Verifica conflito de estado/regra de negócio. */
export function isConflict(error: unknown): boolean {
  return error instanceof ApiHttpError && error.status === 409;
}

/** Verifica recurso inexistente. */
export function isNotFound(error: unknown): boolean {
  return error instanceof ApiHttpError && error.status === 404;
}

/** Verifica limite de taxa atingido (HTTP 429). */
export function isRateLimited(error: unknown): error is ApiHttpError {
  return error instanceof ApiHttpError && error.status === 429;
}

