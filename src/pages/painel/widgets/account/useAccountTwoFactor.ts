/**
 * Hook de estado e integração HTTP para ativação e desativação da Verificação
 * em Duas Etapas (2FA) na área "Minha conta".
 */
import { useEffect, useRef, useState } from "react";

import { useToast } from "../../../../components/toast/use-toast";
import { ApiHttpError } from "../../../../services/apiClient";
import {
  getTwoFactorStatus,
  requestTwoFactorActivation,
  requestTwoFactorDeactivation,
  verifyTwoFactorActivation,
  verifyTwoFactorDeactivation,
} from "../../../../services/auth.service";
import {
  extractRemainingAttempts,
  formatCountdown,
} from "../../../auth/authCountdown";
import type { PerfilSessao } from "../../types/homePanel.types";

export type TwoFactorDialogStep = "request" | "verify";
export type TwoFactorOperation = "activation" | "deactivation";

export function normalizeTwoFactorCode(value: string): string {
  return value.replace(/\D/g, "").slice(0, 6);
}

function extractActive2FA(error: ApiHttpError): boolean | undefined {
  const payload = error.payload;
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return undefined;
  }

  const root = payload as Record<string, unknown>;
  const candidates: unknown[] = [root, root.data, root.payload, root.response];
  if (
    root.response &&
    typeof root.response === "object" &&
    !Array.isArray(root.response)
  ) {
    const response = root.response as Record<string, unknown>;
    candidates.push(response.data, response.payload, response.response);
  }

  for (const candidate of candidates) {
    if (
      candidate &&
      typeof candidate === "object" &&
      !Array.isArray(candidate) &&
      Object.prototype.hasOwnProperty.call(candidate, "active2FA")
    ) {
      const value = (candidate as Record<string, unknown>).active2FA;
      if (typeof value === "boolean") {
        return value;
      }
    }
  }

  return undefined;
}

function profileHasTwoFactorEnabled(perfil: PerfilSessao): boolean {
  const record = perfil as unknown as Record<string, unknown>;
  return (
    record.status2FA === true ||
    record.active2FA === true ||
    record.twoFactorEnabled === true
  );
}

function rateLimitHint(error: ApiHttpError, actionLabel: string): string {
  if (error.retryAfterSeconds && error.retryAfterSeconds > 0) {
    return `Muitas tentativas de ${actionLabel}. Aguarde ${formatCountdown(error.retryAfterSeconds)} antes de tentar novamente.`;
  }
  return `Muitas tentativas de ${actionLabel}. Aguarde antes de tentar novamente.`;
}

export function useAccountTwoFactor(perfil: PerfilSessao) {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<TwoFactorDialogStep>("request");
  const [operation, setOperation] = useState<TwoFactorOperation>("activation");
  const [code, setCode] = useState("");
  const [serverEnabled, setServerEnabled] = useState<boolean | null>(null);
  const [statusLoading, setStatusLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const codeRef = useRef<HTMLInputElement>(null);

  const enabled = serverEnabled ?? profileHasTwoFactorEnabled(perfil);

  useEffect(() => {
    let mounted = true;
    void getTwoFactorStatus()
      .then((result) => {
        if (mounted) {
          setServerEnabled(result.active2FA === true);
        }
      })
      .catch(() => {
        // Mantém o valor já recebido do perfil como fallback visual.
      })
      .finally(() => {
        if (mounted) {
          setStatusLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  function resetDialog(): void {
    setOpen(false);
    setStep("request");
    setOperation("activation");
    setCode("");
    setError(null);
  }

  function close(): void {
    if (starting || verifying) {
      return;
    }
    resetDialog();
  }

  async function beginOperation(target: TwoFactorOperation): Promise<void> {
    const isActivation = target === "activation";
    if (starting || verifying || statusLoading || enabled === isActivation) {
      return;
    }

    const actionLabel = isActivation ? "ativação" : "desativação";
    setStarting(true);
    setOperation(target);
    setError(null);

    try {
      const result = isActivation
        ? await requestTwoFactorActivation()
        : await requestTwoFactorDeactivation();

      const alreadySynced = isActivation
        ? result.active2FA === true
        : result.active2FA === false && result.requires2FA === false;

      if (alreadySynced) {
        setServerEnabled(isActivation);
        resetDialog();
        toast.success(
          isActivation
            ? "A Verificação em Duas Etapas já está ativa."
            : "A Verificação em Duas Etapas já está desativada.",
        );
        return;
      }

      setStep("verify");
      setCode("");
      setOpen(true);
      window.setTimeout(() => {
        codeRef.current?.focus();
      }, 0);
    } catch (err) {
      if (err instanceof ApiHttpError) {
        const active2FA = extractActive2FA(err);
        if (active2FA === isActivation) {
          setServerEnabled(isActivation);
          resetDialog();
          toast.success(
            isActivation
              ? "A Verificação em Duas Etapas já está ativa."
              : "A Verificação em Duas Etapas já está desativada.",
          );
          return;
        }

        setError(
          err.status === 429
            ? rateLimitHint(err, actionLabel)
            : err.status === 401
              ? "Sua sessão expirou. Atualize a página e faça login novamente."
              : err.status === 403
                ? "A conta não está disponível para esta operação."
                : err.message,
        );
        setOpen(true);
        return;
      }

      setError(
        err instanceof Error
          ? err.message
          : `Não foi possível iniciar a ${actionLabel} da Verificação em Duas Etapas.`,
      );
      setOpen(true);
    } finally {
      setStarting(false);
    }
  }

  async function submitVerification(
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    if (verifying) {
      return;
    }

    const normalized = normalizeTwoFactorCode(code);
    if (!/^\d{6}$/.test(normalized)) {
      setError("Informe exatamente 6 dígitos.");
      setCode(normalized);
      codeRef.current?.focus();
      return;
    }

    const isActivation = operation === "activation";
    const actionLabel = isActivation ? "ativação" : "desativação";
    setVerifying(true);
    setError(null);

    try {
      const result = isActivation
        ? await verifyTwoFactorActivation(normalized)
        : await verifyTwoFactorDeactivation(normalized);

      if (result.active2FA !== isActivation) {
        setError(
          `O servidor não confirmou a ${actionLabel} da Verificação em Duas Etapas.`,
        );
        return;
      }

      setServerEnabled(isActivation);
      resetDialog();
      toast.success(
        isActivation
          ? "Verificação em Duas Etapas ativada com sucesso."
          : "Verificação em Duas Etapas desativada com sucesso.",
      );
    } catch (err) {
      if (err instanceof ApiHttpError) {
        const active2FA = extractActive2FA(err);
        if (active2FA === isActivation) {
          setServerEnabled(isActivation);
          resetDialog();
          toast.success(
            isActivation
              ? "A Verificação em Duas Etapas já está ativa."
              : "A Verificação em Duas Etapas já está desativada.",
          );
          return;
        }

        const attemptsLeft = extractRemainingAttempts(err);
        setError(
          err.status === 429
            ? rateLimitHint(err, `${actionLabel} da 2FA`)
            : err.status === 400 || err.status === 401
              ? typeof attemptsLeft === "number"
                ? `Código inválido. ${attemptsLeft === 1 ? "Resta 1 tentativa." : `Restam ${attemptsLeft} tentativas.`}`
                : "O código informado é inválido ou expirou."
              : err.status === 403
                ? "A sessão ou a conta não permite concluir esta operação."
                : err.message,
        );

        if (err.status === 401 && attemptsLeft === undefined) {
          setStep("request");
          setCode("");
        }
        return;
      }

      setError(
        err instanceof Error
          ? err.message
          : `Não foi possível confirmar a ${actionLabel} da Verificação em Duas Etapas.`,
      );
    } finally {
      setVerifying(false);
    }
  }

  return {
    open,
    step,
    operation,
    code,
    enabled,
    statusLoading,
    starting,
    verifying,
    error,
    codeRef,
    close,
    beginActivation: () => beginOperation("activation"),
    beginDeactivation: () => beginOperation("deactivation"),
    submitVerification,
    updateCode: (value: string) => {
      setCode(normalizeTwoFactorCode(value));
      setError(null);
    },
  };
}
