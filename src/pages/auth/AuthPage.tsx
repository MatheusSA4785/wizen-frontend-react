/**
 * Export default: `AuthManager`, principal contrato consumível deste módulo.
 */

/**
 * Seleciona e coordena os fluxos de autenticação disponíveis na rota pública
 * de acesso, recuperação de credenciais e autenticação em duas etapas.
 *
 * @remarks
 * Contratos principais: `AuthManager`.
 * Integrações de biblioteca: `react`, `react-router-dom`.
 * Efeitos observáveis: navegação de rota.
 */

import { useEffect, useMemo, useState } from "react";

import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import { Heading, Notice } from "../../design-system";

import CookieBanner from "../../components/privacy/CookieBanner";
import Footer from "../../components/footer";
import Header from "../../components/Header";

import {
  getSession,
  type PerfilSessaoGlobal,
} from "../../services/auth.service";

import { ApiHttpError, ApiNetworkError } from "../../services/apiClient";

import { safeReturnTo } from "../../shared/auth/navigation";

import { type TwoFactorChallengeMeta } from "./authCountdown";
import ForgotPasswordPage from "./ForgotPasswordPage";
import LoginPage from "./LoginPage";
import PasswordChangePage from "./PasswordChangePage";
import RegisterPage from "./RegisterPage";
import ResetPasswordPage from "./ResetPasswordPage";
import TwoFactorPage from "./TwoFactorPage";

import styles from "./formulario.module.css";

type Modo =
  | "login"
  | "register"
  | "password-change"
  | "forgot"
  | "reset"
  | "two-factor";

export default function AuthManager(): React.ReactElement {
  const [params] = useSearchParams();

  const location = useLocation();
  const navigate = useNavigate();

  /**
   * Rotas públicas especiais que utilizam o mesmo shell visual
   * da autenticação, mas não devem tentar carregar uma sessão
   * antes de renderizar.
   */
  const resetRoute = location.pathname === "/reset-password";

  const twoFactorRoute = location.pathname === "/2fa";

  const publicAuthRoute = resetRoute || twoFactorRoute;

  /**
   * Token de redefinição de senha recebido pela query string:
   * /reset-password?token=...
   */
  const resetToken = params.get("token")?.trim() ?? "";

  const [twoFactorMeta, setTwoFactorMeta] =
    useState<TwoFactorChallengeMeta | null>(null);

  const [checking, setChecking] = useState(true);

  const [modo, setModo] = useState<Modo>("login");

  const [perfil, setPerfil] = useState<PerfilSessaoGlobal | null>(null);

  const [bootstrapError, setBootstrapError] = useState<string | null>(null);

  /**
   * Destino seguro utilizado depois que
   * a autenticação for concluída.
   */
  const returnTo = useMemo(
    () => safeReturnTo(params.get("returnTo")),
    [params],
  );

  /**
   * Verifica sessão existente somente nas
   * rotas apropriadas.
   *
   * /reset-password não depende de sessão.
   *
   * /2fa também não consulta /auth/me antes
   * da confirmação do segundo fator.
   */
  useEffect(() => {
    if (publicAuthRoute) {
      return;
    }

    let active = true;

    void getSession()
      .then((session) => {
        if (!active) {
          return;
        }

        setPerfil(session);

        if (
          session.mustChangePassword ||
          session.accountStatus === "PENDING_PASSWORD_CHANGE"
        ) {
          setModo("password-change");

          setChecking(false);

          return;
        }

        navigate(returnTo, {
          replace: true,
        });
      })
      .catch((error: unknown) => {
        if (!active) {
          return;
        }

        if (error instanceof ApiHttpError && error.status === 401) {
          /**
           * Não existir sessão é o estado
           * esperado antes do login.
           */
          setBootstrapError(null);
        } else if (error instanceof ApiNetworkError) {
          setBootstrapError(
            "Servidor indisponível. Verifique a conexão com o WIZEN e tente novamente.",
          );
        } else {
          setBootstrapError(
            "Não foi possível validar sua sessão agora. Você ainda pode tentar entrar novamente.",
          );
        }

        setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [navigate, publicAuthRoute, returnTo]);

  /**
   * Retorna ao fluxo normal de login.
   */
  function returnToAuth(): void {
    setChecking(true);
    setBootstrapError(null);
    setPerfil(null);
    setTwoFactorMeta(null);
    setModo("login");

    navigate("/auth", {
      replace: true,
    });
  }

  /**
   * Encaminha o usuário para a etapa de 2FA.
   *
   * O código NÃO é enviado pela URL.
   *
   * Portanto:
   *
   * /2fa
   *
   * em vez de:
   *
   * /2fa?code=123456
   */
  function goToTwoFactor(meta?: TwoFactorChallengeMeta): void {
    setBootstrapError(null);
    setPerfil(null);
    setTwoFactorMeta(meta ?? null);

    const requestedReturnTo = params.get("returnTo");

    if (requestedReturnTo) {
      const query = new URLSearchParams();

      query.set("returnTo", requestedReturnTo);

      navigate(`/2fa?${query.toString()}`, {
        replace: true,
      });

      return;
    }

    navigate("/2fa", {
      replace: true,
    });
  }

  /**
   * Recebe uma sessão depois da autenticação
   * convencional ou depois da conclusão do 2FA.
   */
  function authenticated(session: PerfilSessaoGlobal): void {
    setPerfil(session);
    setBootstrapError(null);
    setTwoFactorMeta(null);

    if (
      session.mustChangePassword ||
      session.accountStatus === "PENDING_PASSWORD_CHANGE"
    ) {
      setModo("password-change");

      return;
    }

    navigate(returnTo, {
      replace: true,
    });
  }

  /**
   * A URL possui precedência sobre o
   * modo interno do formulário.
   */
  const activeMode: Modo = resetRoute
    ? "reset"
    : twoFactorRoute
      ? "two-factor"
      : modo;

  /**
   * Rotas públicas especiais não executam
   * o bootstrap de sessão.
   */
  const isChecking = publicAuthRoute ? false : checking;

  if (isChecking) {
    return (
      <div className={styles.loading} role="status" aria-live="polite">
        <span className={styles.loadingSpinner} aria-hidden="true" />
        Validando sessão…
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Header variant="hero" />

      <main className={styles.authMain}>
        <section className={styles.authIntro} aria-label="WIZEN Atendimento">
          <span>WIZEN ATENDIMENTO</span>

          <Heading level={1}>Seu atendimento em um único fluxo.</Heading>

          <p>
            Acompanhe seus protocolos, veja cada etapa, autorize serviços e
            consulte garantias com uma linguagem simples e direta.
          </p>
        </section>

        <div className={styles.formulario}>
          {bootstrapError ? (
            <Notice tone="warning" role="alert">
              {bootstrapError}
            </Notice>
          ) : null}

          {activeMode === "login" && (
            <LoginPage
              onSwitchToRegister={() => setModo("register")}
              onForgotPassword={() => setModo("forgot")}
              onAuthenticated={authenticated}
              onRequiresTwoFactor={goToTwoFactor}
            />
          )}

          {activeMode === "register" && (
            <RegisterPage onSwitchToLogin={() => setModo("login")} />
          )}

          {activeMode === "forgot" && (
            <ForgotPasswordPage onBack={() => setModo("login")} />
          )}

          {activeMode === "reset" && (
            <ResetPasswordPage
              token={resetToken}
              onDone={returnToAuth}
              onBack={returnToAuth}
            />
          )}

          {activeMode === "two-factor" && (
            <TwoFactorPage
              challengeMeta={twoFactorMeta}
              onAuthenticated={authenticated}
              onBack={returnToAuth}
            />
          )}

          {activeMode === "password-change" && (
            <PasswordChangePage
              perfil={perfil}
              onSuccess={async () => {
                const session = await getSession();

                setPerfil(session);

                navigate(returnTo, {
                  replace: true,
                });
              }}
            />
          )}
        </div>
      </main>

      <Footer />

      <CookieBanner />
    </div>
  );
}
