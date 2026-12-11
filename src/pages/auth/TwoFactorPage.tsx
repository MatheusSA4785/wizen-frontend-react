/**
 * Export default: `TwoFactorPage`, principal contrato consumível deste módulo.
 */

/**
 * Implementa a etapa de autenticação em duas etapas, incluindo cronômetro de
 * expiração, exibição do e-mail mascarado, tentativas restantes, reenvio com
 * cooldown e tratamento de `Retry-After` em respostas HTTP 429.
 *
 * @remarks
 * Contratos principais: `TwoFactorPage`.
 * Integrações de biblioteca: `react`.
 */

import { useRef, useState } from "react";

import { Button, Heading, TextField } from "../../design-system";

import { useToast } from "../../components/toast/use-toast";

import { ApiHttpError } from "../../services/apiClient";

import {
  getSession,
  resendTwoFactorCode,
  verifyTwoFactorCode,
  type PerfilSessaoGlobal,
} from "../../services/auth.service";

import {
  extractFieldErrors,
  extractRemainingAttempts,
  formatCountdown,
  useCountdown,
  type TwoFactorChallengeMeta,
} from "./authCountdown";

import styles from "./formulario.module.css";

const DEFAULT_RESEND_COOLDOWN_SECONDS = 60;
const DEFAULT_LOCKOUT_SECONDS = 60;

type Props = {
  challengeMeta?: TwoFactorChallengeMeta | null;
  onAuthenticated: (session: PerfilSessaoGlobal) => void;
  onBack: () => void;
};

function normalizeCode(value: string): string {
  return value.replace(/\D/g, "").slice(0, 6);
}

export default function TwoFactorPage({
  challengeMeta,
  onAuthenticated,
  onBack,
}: Props): React.ReactElement {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [maskedEmail, setMaskedEmail] = useState<string | undefined>(
    challengeMeta?.maskedEmail,
  );
  const [remainingAttempts, setRemainingAttempts] = useState<
    number | undefined
  >(challengeMeta?.maxAttempts);
  const [hasExpiryTimer, setHasExpiryTimer] = useState<boolean>(
    typeof challengeMeta?.expiresInMinutes === "number" &&
      challengeMeta.expiresInMinutes > 0,
  );

  const expiryCountdown = useCountdown(
    challengeMeta?.expiresInMinutes ? challengeMeta.expiresInMinutes * 60 : 0,
  );
  const resendCooldown = useCountdown(
    challengeMeta?.cooldownSeconds ??
      (challengeMeta ? DEFAULT_RESEND_COOLDOWN_SECONDS : 0),
  );
  const lockoutCooldown = useCountdown(0);

  const codeRef = useRef<HTMLInputElement>(null);
  const toast = useToast();

  const isLockedOut = lockoutCooldown.remainingSeconds > 0;
  const isResendCoolingDown = resendCooldown.remainingSeconds > 0;
  const isExpired = hasExpiryTimer && expiryCountdown.remainingSeconds === 0;
  const busy = loading || resending;

  function updateCode(value: string): void {
    setCode(normalizeCode(value));
    setFieldErrors((current) => ({ ...current, code: "" }));
    setGlobalError(null);
  }

  async function handleResend(): Promise<void> {
    if (busy || isResendCoolingDown || isLockedOut) {
      return;
    }

    setResending(true);
    setGlobalError(null);
    setFieldErrors({});

    try {
      const result = await resendTwoFactorCode();

      if (result.maskedEmail) {
        setMaskedEmail(result.maskedEmail);
      }
      if (
        typeof result.expiresInMinutes === "number" &&
        result.expiresInMinutes > 0
      ) {
        setHasExpiryTimer(true);
        expiryCountdown.start(result.expiresInMinutes * 60);
      }
      resendCooldown.start(
        result.cooldownSeconds ?? DEFAULT_RESEND_COOLDOWN_SECONDS,
      );
      setRemainingAttempts(result.maxAttempts);
      setCode("");
      toast.success("Novo código de verificação enviado para o seu e-mail.");
      codeRef.current?.focus();
    } catch (error) {
      if (error instanceof ApiHttpError) {
        if (error.status === 429) {
          const wait =
            error.retryAfterSeconds ?? DEFAULT_RESEND_COOLDOWN_SECONDS;
          resendCooldown.start(wait);
          setGlobalError(
            `Aguarde ${formatCountdown(wait)} antes de solicitar um novo código.`,
          );
          return;
        }

        setGlobalError(
          error.status === 401
            ? "Seu desafio de verificação expirou. Volte para o login e entre novamente."
            : error.message,
        );
        return;
      }

      setGlobalError("Não foi possível reenviar o código agora.");
    } finally {
      setResending(false);
    }
  }

  async function submit(
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    if (busy || isLockedOut) {
      return;
    }

    const normalized = normalizeCode(code);

    if (!normalized) {
      setGlobalError("Informe o código de verificação.");
      setFieldErrors({ code: "Informe o código de verificação." });
      codeRef.current?.focus();
      return;
    }

    if (!/^\d{6}$/.test(normalized)) {
      setGlobalError("O código deve possuir 6 dígitos.");
      setFieldErrors({ code: "Digite exatamente 6 números." });
      codeRef.current?.focus();
      return;
    }

    setLoading(true);
    setGlobalError(null);
    setFieldErrors({});

    try {
      try {
        await verifyTwoFactorCode(normalized);
      } catch (error) {
        if (error instanceof ApiHttpError) {
          const fields = extractFieldErrors(error);
          setFieldErrors(fields);

          if (error.status === 429) {
            const wait = error.retryAfterSeconds ?? DEFAULT_LOCKOUT_SECONDS;
            lockoutCooldown.start(wait);
            setRemainingAttempts(0);
            setGlobalError(null);
            return;
          }

          const attemptsLeft = extractRemainingAttempts(error);
          if (typeof attemptsLeft === "number") {
            setRemainingAttempts(attemptsLeft);
          }

          const message =
            error.status === 400 || error.status === 401
              ? typeof attemptsLeft === "number"
                ? `Código inválido. ${
                    attemptsLeft === 1
                      ? "Resta 1 tentativa."
                      : `Restam ${attemptsLeft} tentativas.`
                  }`
                : error.message || "Código inválido ou expirado."
              : error.status === 403
                ? "A conta não está disponível para acesso."
                : error.message;

          setGlobalError(message);

          if (error.status === 400 || error.status === 401 || fields.code) {
            setFieldErrors((current) => ({
              ...current,
              code: current.code || "Verifique o código informado.",
            }));
            codeRef.current?.focus();
          }

          return;
        }

        setGlobalError("Não foi possível verificar o código agora.");
        return;
      }

      try {
        const session = await getSession();
        toast.success("Verificação concluída com sucesso.");
        onAuthenticated(session);
      } catch {
        setGlobalError(
          "A verificação foi aceita, mas não foi possível carregar a sessão. Tente novamente.",
        );
      }
    } finally {
      setLoading(false);
    }
  }

  const activeAlertMessage = isLockedOut
    ? `Limite de tentativas atingido. Aguarde ${formatCountdown(lockoutCooldown.remainingSeconds)} para tentar novamente.`
    : globalError;

  return (
    <form className={styles.entries} onSubmit={submit} noValidate>
      <div className={styles.formHeader}>
        <span>ACESSO SEGURO</span>

        <Heading level={2}>Verificação em duas etapas</Heading>

        <p>
          {maskedEmail ? (
            <>
              Informe o código de 6 dígitos enviado para{" "}
              <strong>{maskedEmail}</strong> para concluir o acesso.
            </>
          ) : (
            "Use o código de 6 dígitos enviado para o seu e-mail para concluir o acesso."
          )}
        </p>
      </div>

      {hasExpiryTimer || typeof remainingAttempts === "number" ? (
        <div
          className={`${styles.twoFactorMeta} ${isExpired ? styles.metaExpired : ""}`}
          role="status"
          aria-live="polite"
        >
          {hasExpiryTimer ? (
            <span>
              {isExpired ? (
                "Código expirado. Solicite um novo código."
              ) : (
                <>
                  Validade:{" "}
                  <strong>
                    {formatCountdown(expiryCountdown.remainingSeconds)}
                  </strong>
                </>
              )}
            </span>
          ) : null}

          {typeof remainingAttempts === "number" ? (
            <span>
              Tentativas restantes: <strong>{remainingAttempts}</strong>
            </span>
          ) : null}
        </div>
      ) : null}

      {activeAlertMessage ? (
        <div className={styles.globalError} role="alert" aria-live="polite">
          {activeAlertMessage}
        </div>
      ) : null}

      <TextField
        ref={codeRef}
        id="two-factor-code"
        name="code"
        label="Código de verificação"
        value={code}
        inputMode="numeric"
        autoComplete="one-time-code"
        disabled={busy || isLockedOut}
        error={fieldErrors.code}
        helpText={
          code.length === 0
            ? "Digite os 6 números enviados para o seu e-mail."
            : code.length === 6
              ? "Código completo. Confirme para continuar."
              : `${6 - code.length} ${
                  6 - code.length === 1
                    ? "dígito restante"
                    : "dígitos restantes"
                }.`
        }
        onValueChange={updateCode}
      />

      <Button
        type="submit"
        variant="primary"
        className={styles.button}
        loading={loading}
        loadingLabel="Verificando…"
        disabled={busy || isLockedOut || isExpired || code.length !== 6}
      >
        {isLockedOut
          ? `Aguarde ${formatCountdown(lockoutCooldown.remainingSeconds)}`
          : "Confirmar código"}
      </Button>

      <Button
        type="button"
        variant="outline"
        className={styles.buttonSecondary}
        loading={resending}
        loadingLabel="Reenviando…"
        disabled={busy || isResendCoolingDown || isLockedOut}
        onClick={() => void handleResend()}
      >
        {isResendCoolingDown
          ? `Reenviar código em ${formatCountdown(resendCooldown.remainingSeconds)}`
          : "Reenviar código"}
      </Button>

      <Button
        type="button"
        variant="ghost"
        className={styles.buttonSecondary}
        onClick={onBack}
        disabled={busy}
      >
        Voltar para o login
      </Button>
    </form>
  );
}
