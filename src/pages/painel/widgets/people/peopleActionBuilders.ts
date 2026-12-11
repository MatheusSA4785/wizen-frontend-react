/**
 * Construtores puros de confirmação de ações administrativas para `PeopleManagementPanel`.
 */
import type { ButtonVariant } from "../../../../design-system";
import type { AdminUserDetail } from "../../types/homePanel.types";

export type PendingPersonAction = {
  key: string;
  title: string;
  description: string;
  confirmLabel: string;
  variant?: ButtonVariant;
  reasonLabel?: string;
  reasonRequired?: boolean;
  execute: (reason: string) => Promise<boolean>;
};

export function buildPromoteAction(
  person: AdminUserDetail,
  execute: () => Promise<boolean>,
): PendingPersonAction {
  return {
    key: "promote",
    title: "Promover para técnico",
    description: `${person.nomeCompleto} passará a receber as capacidades operacionais do perfil Técnico.`,
    confirmLabel: "Tornar técnico",
    variant: "primary",
    execute,
  };
}

export function buildRevokeSessionsAction(
  person: AdminUserDetail,
  execute: () => Promise<boolean>,
): PendingPersonAction {
  return {
    key: "sessions",
    title: "Encerrar acessos atuais",
    description: `As sessões ativas de ${person.nomeCompleto} serão revogadas e a pessoa precisará autenticar-se novamente.`,
    confirmLabel: "Encerrar acessos",
    execute,
  };
}

export function buildRegenerateCredentialAction(
  person: AdminUserDetail,
  execute: () => Promise<boolean>,
): PendingPersonAction {
  return {
    key: "regen-tech",
    title: "Gerar nova senha temporária",
    description: `Uma nova credencial temporária será criada para ${person.nomeCompleto}. O valor anterior deixará de ser o caminho de recuperação.`,
    confirmLabel: "Gerar senha temporária",
    variant: "primary",
    execute,
  };
}

export function buildRevokeCredentialAction(
  person: AdminUserDetail,
  execute: () => Promise<boolean>,
): PendingPersonAction {
  return {
    key: "revoke-tech",
    title: "Revogar acesso técnico",
    description: `${person.nomeCompleto} ficará sem acesso técnico até uma nova liberação de credenciais.`,
    confirmLabel: "Revogar acesso",
    execute,
  };
}

export function buildResetCredentialsAction(
  person: AdminUserDetail,
  execute: () => Promise<boolean>,
): PendingPersonAction {
  return {
    key: "reset-user",
    title: "Redefinir senha de acesso",
    description: `${person.nomeCompleto} receberá um novo fluxo de credencial temporária e deverá trocar a senha no próximo acesso.`,
    confirmLabel: "Redefinir senha",
    variant: "primary",
    execute,
  };
}

export function buildToggleAccountAction(
  person: AdminUserDetail,
  execute: (enable: boolean, reason: string) => Promise<boolean>,
): PendingPersonAction {
  const enable = person.accountStatus === "DISABLED";
  return {
    key: enable ? "enable" : "disable",
    title: enable ? "Reativar conta" : "Desativar conta",
    description: enable
      ? `${person.nomeCompleto} voltará a poder autenticar-se conforme as regras atuais da conta.`
      : `${person.nomeCompleto} perderá o acesso operacional. Sessões e capacidades atuais poderão deixar de ser válidas.`,
    confirmLabel: enable ? "Reativar conta" : "Desativar conta",
    variant: enable ? "primary" : "danger",
    reasonLabel: "Motivo administrativo (opcional)",
    execute: (reason) => execute(enable, reason),
  };
}
