/**
 * Centraliza o transporte HTTP de baixo nível do frontend.
 *
 * @remarks
 * O Requesitor não conhece regras de negócio do WIZEN, envelopes da API,
 * permissões ou política de CSRF. Sua responsabilidade é exclusivamente
 * executar qualquer requisição HTTP de forma uniforme e devolver a resposta
 * HTTP acompanhada do corpo já interpretado.
 *
 * Suporta:
 * - qualquer método HTTP;
 * - URLs relativas à API ou URLs absolutas;
 * - JSON, texto, Blob e ArrayBuffer;
 * - FormData e outros BodyInit;
 * - cookies/credenciais;
 * - AbortSignal fornecido explicitamente pelo chamador;
 * - headers customizados;
 * - respostas HTTP de sucesso ou erro sem transformar status em exceção.
 *
 * Importante:
 * - não cria AbortController;
 * - não aplica timeout implícito;
 * - não repete requisições automaticamente;
 * - não transforma 4xx/5xx em falha de rede.
 */

export const API_URL =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ??
  "http://localhost:8080";

/**
 * Diagnóstico HTTP só pode ser ativado em desenvolvimento.
 * Em produção, os metadados de requisições nunca são enviados ao console.
 * Para depuração local, configure VITE_HTTP_DEBUG=true no .env do frontend.
 */
const HTTP_DEBUG_ENABLED =
  import.meta.env.DEV && import.meta.env.VITE_HTTP_DEBUG === "true";

function logHttpDebug(
  message: string,
  details: Record<string, unknown>,
): void {
  if (HTTP_DEBUG_ENABLED) {
    console.debug(message, details);
  }
}

/** Tipo de interpretação desejada para o corpo da resposta. */
export type RequesitorResponseType =
  | "auto"
  | "json"
  | "text"
  | "blob"
  | "arrayBuffer";

/**
 * Opções aceitas pelo Requesitor.
 *
 * `responseType` define como respostas bem-sucedidas são interpretadas.
 * `errorResponseType` define como respostas HTTP não bem-sucedidas são lidas.
 */
export type RequesitorRequestInit = Omit<RequestInit, "headers"> & {
  headers?: HeadersInit;
  responseType?: RequesitorResponseType;
  errorResponseType?: RequesitorResponseType;
};

/** Resultado de uma execução HTTP, independentemente do status retornado. */
export type RequesitorResult<T = unknown> = {
  response: Response;
  body: T;
  url: string;
  method: string;
};

/**
 * Representa exclusivamente uma falha de transporte.
 *
 * Uma resposta HTTP 400, 401, 403, 409, 413 ou 500 não gera esta exceção.
 * Ela é utilizada somente quando o fetch não consegue produzir uma Response.
 */
export class RequesitorNetworkError extends Error {
  readonly cause?: unknown;
  readonly url: string;
  readonly method: string;

  constructor(
    url: string,
    method: string,
    cause?: unknown,
    message = "Não foi possível estabelecer comunicação com o servidor.",
  ) {
    super(message);

    this.name = "RequesitorNetworkError";
    this.url = url;
    this.method = method;
    this.cause = cause;

    Object.setPrototypeOf(this, RequesitorNetworkError.prototype);
  }
}

/** Verifica se um valor é FormData sem depender apenas do tipo estático. */
function isFormDataBody(
  body: BodyInit | null | undefined,
): body is FormData {
  return typeof FormData !== "undefined" && body instanceof FormData;
}

/** Determina se uma URL já é absoluta. */
function isAbsoluteUrl(value: string): boolean {
  return /^[a-z][a-z\d+.-]*:\/\//i.test(value);
}

/**
 * Gera um identificador local para correlacionar os logs de uma mesma request.
 *
 * @remarks
 * O identificador existe somente para diagnóstico no navegador e não é
 * enviado ao backend.
 */
function createRequestId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Interpreta automaticamente o corpo conforme o Content-Type.
 *
 * JSON é desserializado quando possível. Conteúdo textual é preservado como
 * string e os demais formatos são tratados como Blob.
 */
async function readAuto(response: Response): Promise<unknown> {
  if (response.status === 204 || response.status === 205) {
    return null;
  }

  const contentType = (
    response.headers.get("content-type") ?? ""
  ).toLocaleLowerCase("en-US");

  if (
    contentType.includes("application/json") ||
    contentType.includes("+json")
  ) {
    const text = await response.text();

    if (!text.trim()) {
      return null;
    }

    try {
      return JSON.parse(text) as unknown;
    } catch {
      return text;
    }
  }

  if (
    contentType.startsWith("text/") ||
    contentType.includes("application/xml") ||
    contentType.includes("application/xhtml+xml") ||
    contentType.includes("application/javascript") ||
    contentType.includes("application/x-www-form-urlencoded")
  ) {
    return response.text();
  }

  if (!contentType) {
    const text = await response.text();

    return text.trim() ? text : null;
  }

  return response.blob();
}

/** Interpreta o corpo de acordo com o modo solicitado. */
async function readBody(
  response: Response,
  responseType: RequesitorResponseType,
): Promise<unknown> {
  if (response.status === 204 || response.status === 205) {
    return null;
  }

  switch (responseType) {
    case "json": {
      const text = await response.text();

      if (!text.trim()) {
        return null;
      }

      try {
        return JSON.parse(text) as unknown;
      } catch {
        return text;
      }
    }

    case "text":
      return response.text();

    case "blob":
      return response.blob();

    case "arrayBuffer":
      return response.arrayBuffer();

    case "auto":
    default:
      return readAuto(response);
  }
}

/**
 * Produz uma representação segura de headers para diagnóstico.
 *
 * @remarks
 * Headers potencialmente sensíveis não têm seus valores registrados.
 */
function debugHeaders(headers: Headers): Record<string, string> {
  const result: Record<string, string> = {};
  const sensitiveHeaders = new Set([
    "authorization",
    "cookie",
    "set-cookie",
    "x-csrf-token",
    "x-xsrf-token",
  ]);

  headers.forEach((value, key) => {
    result[key] = sensitiveHeaders.has(key.toLocaleLowerCase("en-US"))
      ? "[REDACTED]"
      : value;
  });

  return result;
}

/**
 * Registra somente metadados do FormData.
 *
 * @remarks
 * O conteúdo textual das partes não é exibido. Isso evita expor CPF,
 * credenciais, descrições do atendimento e outros dados pessoais no console.
 *
 * Para arquivos são registrados somente:
 * - nome do campo;
 * - nome do arquivo;
 * - tamanho em bytes e MiB;
 * - MIME type;
 * - data de última modificação.
 *
 * Para Blob são registrados somente tamanho e MIME type.
 */
function debugFormData(
  formData: FormData,
  requestId: string,
  method: string,
  url: string,
): void {
  const partes: Array<Record<string, unknown>> = [];
  let quantidadeArquivos = 0;
  let totalArquivosBytes = 0;

  for (const [campo, valor] of formData.entries()) {
    if (valor instanceof File) {
      quantidadeArquivos += 1;
      totalArquivosBytes += valor.size;

      partes.push({
        campo,
        tipo: "File",
        nome: valor.name,
        tamanhoBytes: valor.size,
        tamanhoMiB: Number((valor.size / 1024 / 1024).toFixed(2)),
        mimeType: valor.type,
        ultimaModificacao: valor.lastModified,
      });

      continue;
    }

    /*
     * FormDataEntryValue é `string | File`. Blobs adicionados ao FormData são
     * expostos pelo navegador como File (normalmente com nome "blob"), por
     * isso não existe um terceiro ramo necessário aqui.
     */
    partes.push({
      campo,
      tipo: "string",
      tamanhoCaracteres: valor.length,
      conteudo: "[OMITIDO]",
    });
  }

  logHttpDebug(`[HTTP ${requestId}] FORMDATA`, {
    method,
    url,
    quantidadePartes: partes.length,
    quantidadeArquivos,
    totalArquivosBytes,
    totalArquivosMiB: Number(
      (totalArquivosBytes / 1024 / 1024).toFixed(2),
    ),
    partes,
    time: new Date().toISOString(),
  });
}

/**
 * Retorna uma descrição simples do corpo HTTP para fins de diagnóstico.
 *
 * @remarks
 * O conteúdo do body não é serializado nem exibido.
 */
function describeBody(
  body: BodyInit | null | undefined,
): Record<string, unknown> {
  if (body == null) {
    return {
      bodyType: null,
    };
  }

  if (isFormDataBody(body)) {
    return {
      bodyType: "FormData",
    };
  }

  if (typeof body === "string") {
    return {
      bodyType: "string",
      tamanhoCaracteres: body.length,
    };
  }

  if (typeof Blob !== "undefined" && body instanceof Blob) {
    return {
      bodyType: "Blob",
      tamanhoBytes: body.size,
      mimeType: body.type,
    };
  }

  if (
    typeof URLSearchParams !== "undefined" &&
    body instanceof URLSearchParams
  ) {
    return {
      bodyType: "URLSearchParams",
    };
  }

  if (typeof ArrayBuffer !== "undefined" && body instanceof ArrayBuffer) {
    return {
      bodyType: "ArrayBuffer",
      tamanhoBytes: body.byteLength,
    };
  }

  if (
    typeof ArrayBuffer !== "undefined" &&
    ArrayBuffer.isView(body)
  ) {
    return {
      bodyType: body.constructor.name,
      tamanhoBytes: body.byteLength,
    };
  }

  return {
    bodyType: body.constructor?.name ?? typeof body,
  };
}

/**
 * Produz uma descrição segura do corpo já interpretado da resposta.
 *
 * @remarks
 * O objetivo é indicar qual resultado foi recebido sem despejar conteúdo
 * possivelmente sensível ou grandes objetos/binários no console.
 */
function describeResponseBody(body: unknown): Record<string, unknown> {
  if (body == null) {
    return {
      bodyType: null,
    };
  }

  if (typeof body === "string") {
    return {
      bodyType: "string",
      tamanhoCaracteres: body.length,
    };
  }

  if (typeof Blob !== "undefined" && body instanceof Blob) {
    return {
      bodyType: "Blob",
      tamanhoBytes: body.size,
      mimeType: body.type,
    };
  }

  if (typeof ArrayBuffer !== "undefined" && body instanceof ArrayBuffer) {
    return {
      bodyType: "ArrayBuffer",
      tamanhoBytes: body.byteLength,
    };
  }

  if (Array.isArray(body)) {
    return {
      bodyType: "Array",
      quantidadeItens: body.length,
    };
  }

  if (typeof body === "object") {
    return {
      bodyType: body.constructor?.name ?? "Object",
      chaves: Object.keys(body as Record<string, unknown>),
    };
  }

  return {
    bodyType: typeof body,
  };
}

/**
 * Executor HTTP genérico do frontend.
 *
 * @remarks
 * A classe não aplica regras específicas da aplicação. Camadas superiores,
 * como apiClient.ts, podem adicionar autenticação, CSRF, envelopes e regras de
 * retry sem duplicar a implementação de transporte.
 *
 * Cada execução recebe um identificador local de diagnóstico. O mesmo
 * identificador aparece nos logs de início, FormData, resposta, resultado
 * interpretado e falha de transporte.
 */
export class Requesitor {
  private readonly baseUrl: string;
  private readonly defaultCredentials: RequestCredentials;

  constructor(
    baseUrl = API_URL,
    defaultCredentials: RequestCredentials = "include",
  ) {
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.defaultCredentials = defaultCredentials;
  }

  /** Resolve uma rota relativa ou preserva uma URL absoluta. */
  resolveUrl(path: string): string {
    if (isAbsoluteUrl(path)) {
      return path;
    }

    if (!path) {
      return this.baseUrl;
    }

    const normalizedPath = path.startsWith("/") ? path : `/${path}`;

    return `${this.baseUrl}${normalizedPath}`;
  }

  /**
   * Executa qualquer requisição HTTP.
   *
   * @remarks
   * Status HTTP de erro continuam sendo resultados normais. Somente uma falha
   * real de transporte lança RequesitorNetworkError.
   *
   * Durante o diagnóstico:
   * - registra início da request;
   * - identifica o tipo de body;
   * - registra metadados seguros de FormData;
   * - registra o status HTTP recebido;
   * - registra o tipo do corpo interpretado;
   * - registra o tempo total;
   * - registra falhas de transporte antes de uma Response existir.
   *
   * Nenhum log modifica, consome ou recria o body enviado ao fetch.
   */
  async request<T = unknown>(
    path: string,
    init: RequesitorRequestInit = {},
  ): Promise<RequesitorResult<T>> {
    const {
      responseType = "auto",
      errorResponseType = "auto",
      headers: suppliedHeaders,
      ...fetchInit
    } = init;

    const requestId = createRequestId();
    const startedAt = performance.now();

    const method = (fetchInit.method ?? "GET").toUpperCase();
    const url = this.resolveUrl(path);
    const headers = new Headers(suppliedHeaders);

    /**
     * O browser precisa gerar o boundary de multipart/form-data.
     *
     * Qualquer Content-Type manual em FormData é removido defensivamente.
     * O próprio navegador adicionará:
     *
     * multipart/form-data; boundary=...
     */
    if (isFormDataBody(fetchInit.body)) {
      headers.delete("Content-Type");

      debugFormData(
        fetchInit.body,
        requestId,
        method,
        url,
      );
    }

    logHttpDebug(`[HTTP ${requestId}] REQUEST`, {
      method,
      url,
      ...describeBody(fetchInit.body),
      headers: debugHeaders(headers),
      credentials:
        fetchInit.credentials ?? this.defaultCredentials,
      hasSignal: fetchInit.signal != null,
      time: new Date().toISOString(),
    });

    let response: Response;

    try {
      response = await fetch(url, {
        ...fetchInit,
        method,
        credentials:
          fetchInit.credentials ?? this.defaultCredentials,
        headers,
      });
    } catch (error) {
      const durationMs = Number(
        (performance.now() - startedAt).toFixed(2),
      );

      console.error(`[HTTP ${requestId}] NETWORK ERROR`, {
        method,
        url,
        durationMs,
        error,
        errorName:
          error instanceof Error ? error.name : undefined,
        errorMessage:
          error instanceof Error ? error.message : String(error),
        time: new Date().toISOString(),
      });

      /**
       * Cancelamento explícito continua sendo responsabilidade do chamador.
       *
       * AbortError não é convertido em indisponibilidade do backend porque pode
       * representar uma decisão intencional da camada chamadora.
       */
      if (
        typeof DOMException !== "undefined" &&
        error instanceof DOMException &&
        error.name === "AbortError"
      ) {
        throw error;
      }

      throw new RequesitorNetworkError(
        url,
        method,
        error,
      );
    }

    const responseReceivedAt = performance.now();

    logHttpDebug(`[HTTP ${requestId}] RESPONSE`, {
      method,
      url,
      status: response.status,
      statusText: response.statusText,
      ok: response.ok,
      redirected: response.redirected,
      responseUrl: response.url,
      contentType: response.headers.get("content-type"),
      contentLength: response.headers.get("content-length"),
      connection: response.headers.get("connection"),
      elapsedUntilHeadersMs: Number(
        (responseReceivedAt - startedAt).toFixed(2),
      ),
      time: new Date().toISOString(),
    });

    const effectiveResponseType = response.ok
      ? responseType
      : errorResponseType;

    let body: unknown;

    try {
      body = await readBody(
        response,
        effectiveResponseType,
      );
    } catch (error) {
      const durationMs = Number(
        (performance.now() - startedAt).toFixed(2),
      );

      console.error(`[HTTP ${requestId}] BODY READ ERROR`, {
        method,
        url,
        status: response.status,
        effectiveResponseType,
        durationMs,
        error,
        errorName:
          error instanceof Error ? error.name : undefined,
        errorMessage:
          error instanceof Error ? error.message : String(error),
        time: new Date().toISOString(),
      });

      throw error;
    }

    const durationMs = Number(
      (performance.now() - startedAt).toFixed(2),
    );

    logHttpDebug(`[HTTP ${requestId}] RESULT`, {
      method,
      url,
      status: response.status,
      ok: response.ok,
      effectiveResponseType,
      ...describeResponseBody(body),
      durationMs,
      time: new Date().toISOString(),
    });

    return {
      response,
      body: body as T,
      url,
      method,
    };
  }
}

/** Instância compartilhada utilizada pelo apiClient e por transportes brutos. */
export const requesitor = new Requesitor();
