/**
 * Utilitários compartilhados de contagem regressiva e leitura de erros HTTP
 * utilizados nas etapas públicas de autenticação (login e verificação 2FA).
 */

import { useCallback, useEffect, useState } from "react";

import type { ApiHttpError } from "../../services/apiClient";

export type TwoFactorChallengeMeta = {
  maskedEmail?: string;
  expiresInMinutes?: number;
  cooldownSeconds?: number;
  maxAttempts?: number;
};

/** Formata segundos inteiros em `MM:SS` (ou `Xs` quando menor que 60s). */
export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

/** Mantém um cronômetro regressivo por segundo, interrompido ao chegar a zero. */
export function useCountdown(initialSeconds = 0): {
  remainingSeconds: number;
  start: (seconds: number) => void;
  clear: () => void;
} {
  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    Math.max(0, Math.ceil(initialSeconds)),
  );

  useEffect(() => {
    if (remainingSeconds <= 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      setRemainingSeconds((current) => Math.max(0, current - 1));
    }, 1000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [remainingSeconds]);

  const start = useCallback((seconds: number) => {
    setRemainingSeconds(Math.max(0, Math.ceil(seconds)));
  }, []);

  const clear = useCallback(() => {
    setRemainingSeconds(0);
  }, []);

  return { remainingSeconds, start, clear };
}

/** Extrai o bloco `data` de envelopes legado ou `ActionEnvelope`. */
function extractErrorData(error: ApiHttpError): Record<string, unknown> | null {
  const payload = error.payload;
  if (!payload || typeof payload !== "object") {
    return null;
  }

  const envelope = payload as Record<string, unknown>;
  const nested =
    envelope.response && typeof envelope.response === "object"
      ? (envelope.response as Record<string, unknown>).data
      : envelope.data;

  if (!nested || typeof nested !== "object" || Array.isArray(nested)) {
    return null;
  }

  return nested as Record<string, unknown>;
}

/** Extrai mapa campo -> mensagem de validação de um `ApiHttpError`. */
export function extractFieldErrors(error: ApiHttpError): Record<string, string> {
  const data = extractErrorData(error);
  if (!data) {
    return {};
  }

  const result: Record<string, string> = {};
  Object.entries(data).forEach(([key, value]) => {
    if (typeof value === "string") {
      result[key] = value;
    }
  });
  return result;
}

/** Extrai `remainingAttempts` quando informado pelo backend em erro 2FA. */
export function extractRemainingAttempts(error: ApiHttpError): number | undefined {
  const data = extractErrorData(error);
  const raw = data?.remainingAttempts;
  if (typeof raw === "number" && Number.isFinite(raw) && raw >= 0) {
    return Math.floor(raw);
  }
  return undefined;
}
