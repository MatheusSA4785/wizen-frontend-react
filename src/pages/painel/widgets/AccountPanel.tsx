/**
 * Exporta `AccountPanel`, componente principal da área "Minha conta".
 *
 * @remarks
 * Orquestra o resumo seguro da sessão, a alteração de senha e a configuração da
 * Verificação em Duas Etapas (2FA) via `useAccountTwoFactor` e
 * `AccountTwoFactorModal`.
 */
import { useState } from "react";

import { useToast } from "../../../components/toast/use-toast";
import { Button, Heading, Modal, PasswordField } from "../../../design-system";
import { ApiHttpError } from "../../../services/apiClient";
import { changePassword } from "../../../services/auth.service";
import { formatCountdown } from "../../auth/authCountdown";
import type { PerfilSessao } from "../types/homePanel.types";
import { cargoLabel } from "../utils/homePanel.utils";
import AccountTwoFactorModal from "./account/AccountTwoFactorModal";
import { useAccountTwoFactor } from "./account/useAccountTwoFactor";
import styles from "./accountPrivacy.module.css";
import sharedStyles from "./shared.module.css";

type Props = {
  perfil: PerfilSessao;
};

export default function AccountPanel({ perfil }: Props) {
  const toast = useToast();
  const twoFactor = useAccountTwoFactor(perfil);

  const [passwordOpen, setPasswordOpen] = useState(false);
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirm: "",
  });
  const [savingPassword, setSavingPassword] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function closePasswordModal(): void {
    if (!savingPassword) {
      setPasswordOpen(false);
    }
  }

  function updatePasswordField(name: keyof typeof form, value: string): void {
    setForm((current) => ({ ...current, [name]: value }));
    setMessage(null);
  }

  async function submitPassword(
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    if (savingPassword) {
      return;
    }

    if (
      !form.currentPassword ||
      !form.newPassword ||
      form.newPassword !== form.confirm
    ) {
      setMessage(
        "Preencha a senha atual e confirme a nova senha corretamente.",
      );
      return;
    }

    setSavingPassword(true);
    setMessage(null);

    try {
      await changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
        repeatPassword: form.confirm,
      });

      setForm({ currentPassword: "", newPassword: "", confirm: "" });
      setMessage(
        "Senha alterada com sucesso. Seu acesso foi renovado e continua ativo.",
      );
      toast.success("Senha alterada com sucesso.");
    } catch (err) {
      if (err instanceof ApiHttpError && err.status === 429) {
        setMessage(
          err.retryAfterSeconds
            ? `Muitas tentativas de alteração de senha. Aguarde ${formatCountdown(err.retryAfterSeconds)} e tente novamente.`
            : "Muitas tentativas de alteração de senha. Aguarde e tente novamente.",
        );
      } else {
        setMessage(
          err instanceof Error
            ? err.message
            : "Não foi possível alterar a senha.",
        );
      }
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <div className={sharedStyles.moduleStack}>
      <section className={sharedStyles.modulePanel}>
        <span className={sharedStyles.eyebrow}>Sessão atual</span>
        <Heading level={2}>Minha conta</Heading>

        <div className={styles.accountCard}>
          <div className={styles.bigAvatar}>
            {perfil.nomeCompleto.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <strong>{perfil.nomeCompleto}</strong>
            <span>{perfil.email}</span>
            <small>Perfil: {cargoLabel(perfil.cargo)}</small>
          </div>
        </div>

        <p>
          São exibidos somente os dados necessários da sua conta. Informações
          internas de segurança não aparecem nesta tela.
        </p>
      </section>

      <section className={sharedStyles.modulePanel}>
        <span className={sharedStyles.eyebrow}>Segurança</span>
        <Heading level={2}>Senha da conta</Heading>
        <p>
          Altere sua senha usando a credencial atual. Depois da confirmação, o
          acesso é renovado automaticamente para evitar interrupções.
        </p>
        <Button
          variant="primary"
          className={sharedStyles.primaryButton}
          onClick={() => {
            setMessage(null);
            setPasswordOpen(true);
          }}
        >
          Alterar senha
        </Button>
      </section>

      <section className={sharedStyles.modulePanel}>
        <span className={sharedStyles.eyebrow}>Segurança</span>
        <Heading level={2}>Verificação em duas etapas</Heading>
        <p>
          Adicione uma segunda etapa de confirmação ao acesso da sua conta.
          Depois da ativação, o WIZEN solicitará um código enviado ao seu
          e-mail sempre que suas credenciais iniciarem uma nova autenticação.
        </p>

        {twoFactor.statusLoading ? (
          <div className={styles.securityAction}>
            <div className={styles.securityStatus}>
              <strong>Verificando proteção</strong>
              <span>
                Consultando o estado atual da Verificação em Duas Etapas.
              </span>
            </div>
            <Button
              variant="secondary"
              className={sharedStyles.primaryButton}
              disabled
            >
              Verificando…
            </Button>
          </div>
        ) : twoFactor.enabled ? (
          <div className={styles.securityAction}>
            <div className={styles.securityStatus}>
              <strong>Proteção ativa</strong>
              <span>
                A Verificação em Duas Etapas está protegendo sua conta. Para
                desativá-la, o WIZEN enviará um novo código temporário para
                {` ${perfil.email}`}.
              </span>
            </div>
            <Button
              variant="secondary"
              className={sharedStyles.primaryButton}
              onClick={() => void twoFactor.beginDeactivation()}
              loading={twoFactor.starting}
              loadingLabel="Enviando código…"
              disabled={twoFactor.starting}
            >
              Desativar verificação em duas etapas
            </Button>
          </div>
        ) : (
          <div className={styles.securityAction}>
            <div className={styles.securityStatus}>
              <strong>Proteção adicional disponível</strong>
              <span>
                A ativação exige confirmação por um código de uso temporário
                enviado para {perfil.email}.
              </span>
            </div>
            <Button
              variant="primary"
              className={sharedStyles.primaryButton}
              onClick={() => void twoFactor.beginActivation()}
              loading={twoFactor.starting}
              loadingLabel="Enviando código…"
              disabled={twoFactor.starting}
            >
              Ativar verificação em duas etapas
            </Button>
          </div>
        )}
      </section>

      <Modal
        open={passwordOpen}
        onClose={closePasswordModal}
        title="Alterar senha"
        description="Confirme a credencial atual e defina uma nova senha."
        closeOnEscape={!savingPassword}
        footer={
          <>
            <Button
              variant="secondary"
              onClick={closePasswordModal}
              disabled={savingPassword}
            >
              Cancelar
            </Button>
            <Button
              variant="primary"
              type="submit"
              form="account-password-form"
              loading={savingPassword}
              loadingLabel="Salvando…"
            >
              Confirmar
            </Button>
          </>
        }
      >
        <form
          id="account-password-form"
          onSubmit={submitPassword}
          className={sharedStyles.actionForm}
        >
          {message ? (
            <div className={sharedStyles.inlineNotice} role="status">
              {message}
            </div>
          ) : null}

          <PasswordField
            label="Senha atual"
            autoComplete="current-password"
            value={form.currentPassword}
            onValueChange={(value) =>
              updatePasswordField("currentPassword", value)
            }
          />
          <PasswordField
            label="Nova senha"
            autoComplete="new-password"
            value={form.newPassword}
            onValueChange={(value) => updatePasswordField("newPassword", value)}
          />
          <PasswordField
            label="Confirmar nova senha"
            autoComplete="new-password"
            value={form.confirm}
            onValueChange={(value) => updatePasswordField("confirm", value)}
          />
        </form>
      </Modal>

      <AccountTwoFactorModal
        open={twoFactor.open}
        email={perfil.email}
        step={twoFactor.step}
        operation={twoFactor.operation}
        code={twoFactor.code}
        starting={twoFactor.starting}
        verifying={twoFactor.verifying}
        error={twoFactor.error}
        codeRef={twoFactor.codeRef}
        onClose={twoFactor.close}
        onCodeChange={twoFactor.updateCode}
        onRequestCode={() =>
          void (twoFactor.operation === "activation"
            ? twoFactor.beginActivation()
            : twoFactor.beginDeactivation())
        }
        onSubmitVerification={(event) =>
          void twoFactor.submitVerification(event)
        }
      />
    </div>
  );
}
