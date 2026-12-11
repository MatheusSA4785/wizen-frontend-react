/**
 * Export default: `LoginPage`, principal contrato consumível deste módulo.
 */

/**
 * Implementa a etapa de autenticação LoginPage, incluindo estado de formulário,
 * validações, feedback de limite de taxa (`Retry-After`) e integração com o
 * serviço de autenticação.
 *
 * @remarks
 * Contratos principais: `LoginPage`.
 * Integrações de biblioteca: `react`.
 */

import { useRef, useState } from "react";

import {
  Button,
  EmailField,
  Heading,
  PasswordField,
} from "../../design-system";

import { useToast } from "../../components/toast/use-toast";

import { ApiHttpError } from "../../services/apiClient";

import {
  getSession,
  login,
  type PerfilSessaoGlobal,
} from "../../services/auth.service";

import {
  extractFieldErrors,
  formatCountdown,
  useCountdown,
  type TwoFactorChallengeMeta,
} from "./authCountdown";

import styles from "./formulario.module.css";

const DEFAULT_RATE_LIMIT_SECONDS = 60;

type Props = {
  onSwitchToRegister: () => void;
  onForgotPassword: () => void;
  onAuthenticated: (session: PerfilSessaoGlobal) => void;

  /**
   * Chamado quando as credenciais foram aceitas, mas o usuário
   * precisa concluir a autenticação em duas etapas.
   */
  onRequiresTwoFactor: (meta?: TwoFactorChallengeMeta) => void;
};

export default function LoginPage({
  onSwitchToRegister,
  onForgotPassword,
  onAuthenticated,
  onRequiresTwoFactor,
}: Props): React.ReactElement {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [globalError, setGlobalError] = useState<string | null>(null);

  const rateLimitCooldown = useCountdown(0);

  const emailRef = useRef<HTMLInputElement>(null);

  const toast = useToast();

  const isCoolingDown = rateLimitCooldown.remainingSeconds > 0;

  function update<K extends keyof typeof form>(
    field: K,
    value: (typeof form)[K],
  ): void {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setFieldErrors((current) => ({
      ...current,
      [field]: "",
    }));

    setGlobalError(null);
  }

  async function submit(
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    if (loading || isCoolingDown) {
      return;
    }

    if (!form.email.trim() || !form.password) {
      setGlobalError("Preencha e-mail e senha.");

      emailRef.current?.focus();

      return;
    }

    setLoading(true);
    setGlobalError(null);
    setFieldErrors({});

    try {
      let result;

      try {
        result = await login(form.email.trim(), form.password);
      } catch (error) {
        if (error instanceof ApiHttpError) {
          const fields = extractFieldErrors(error);

          setFieldErrors(fields);

          if (error.status === 429) {
            const waitSeconds =
              error.retryAfterSeconds ?? DEFAULT_RATE_LIMIT_SECONDS;
            rateLimitCooldown.start(waitSeconds);
            setGlobalError(null);
            return;
          }

          const message =
            error.status === 401
              ? "E-mail ou senha inválidos."
              : error.status === 403
                ? "A conta não está disponível para acesso."
                : error.message;

          setGlobalError(message);

          if (fields.email) {
            emailRef.current?.focus();
          }

          return;
        }

        setGlobalError("Não foi possível autenticar agora.");

        return;
      }

      if (result.requires2FA) {
        toast.success("Código de verificação enviado para o seu e-mail.");

        onRequiresTwoFactor({
          maskedEmail: result.maskedEmail,
          expiresInMinutes: result.expiresInMinutes,
          cooldownSeconds: result.cooldownSeconds,
          maxAttempts: result.maxAttempts,
        });

        return;
      }

      try {
        const session = await getSession();

        toast.success("Login realizado com sucesso.");

        onAuthenticated(session);
      } catch {
        setGlobalError(
          "O login foi aceito, mas não foi possível carregar a sessão. Tente novamente.",
        );
      }
    } finally {
      setLoading(false);
    }
  }

  const activeAlertMessage = isCoolingDown
    ? `Muitas tentativas de acesso. Aguarde ${formatCountdown(rateLimitCooldown.remainingSeconds)} para tentar novamente.`
    : globalError;

  return (
    <form className={styles.entries} onSubmit={submit} noValidate>
      <div className={styles.formHeader}>
        <span>ACESSO SEGURO</span>

        <Heading level={2}>Entrar</Heading>

        <p>
          Use suas credenciais para acessar o painel correspondente ao seu
          perfil.
        </p>
      </div>

      {activeAlertMessage ? (
        <div className={styles.globalError} role="alert" aria-live="polite">
          {activeAlertMessage}
        </div>
      ) : null}

      <EmailField
        ref={emailRef}
        id="login-email"
        name="email"
        label="E-mail"
        value={form.email}
        autoComplete="email"
        autoCapitalize="none"
        error={fieldErrors.email}
        onValueChange={(value) => update("email", value)}
      />

      <PasswordField
        id="login-password"
        name="password"
        label="Senha"
        value={form.password}
        autoComplete="current-password"
        error={fieldErrors.password}
        onValueChange={(value) => update("password", value)}
      />

      <Button
        type="submit"
        variant="primary"
        className={styles.button}
        loading={loading}
        loadingLabel="Entrando…"
        disabled={loading || isCoolingDown}
      >
        {isCoolingDown
          ? `Aguarde ${formatCountdown(rateLimitCooldown.remainingSeconds)}`
          : "Entrar"}
      </Button>

      <Button
        type="button"
        variant="ghost"
        className={styles.buttonSecondary}
        onClick={onForgotPassword}
        disabled={loading}
      >
        Esqueci minha senha
      </Button>

      <Button
        type="button"
        variant="ghost"
        className={styles.buttonSecondary}
        onClick={onSwitchToRegister}
        disabled={loading}
      >
        Cadastrar-se
      </Button>
    </form>
  );
}
