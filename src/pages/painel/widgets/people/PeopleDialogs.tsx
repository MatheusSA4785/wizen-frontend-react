/**
 * Implementa o componente de painel PeopleDialogs, responsável pela interface e interação do domínio People Dialogs.
 *
 * @remarks
 * Contratos principais: `ChangeRoleDialog`, `CreateTechnicianDialog`, `EditPersonDialog`, `ReasonActionDialog`. Integrações de biblioteca: `react`.
 */
import { useState } from "react";
import {
  Button,
  CheckboxField,
  EmailField,
  Modal,
  SelectField,
  TextareaField,
  TextField,
  type ButtonVariant,
} from "../../../../design-system";
import type { Cargo } from "../../types/homePanel.types";

export function CreateTechnicianDialog({
  busy,
  onClose,
  onSubmit,
}: {
  busy: boolean;
  onClose: () => void;
  onSubmit: (name: string, email: string) => Promise<boolean>;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const valid = Boolean(name.trim() && email.trim());

  return (
    <Modal
      open
      title="Adicionar técnico"
      description="Cadastre a pessoa da equipe. A senha temporária será exibida uma única vez após a criação."
      onClose={() => {
        if (!busy) onClose();
      }}
      closeOnEscape={!busy}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={busy}>
            Cancelar
          </Button>
          <Button
            variant="primary"
            loading={busy}
            disabled={!valid}
            onClick={async () => {
              if (await onSubmit(name.trim(), email.trim())) onClose();
            }}
          >
            Adicionar técnico
          </Button>
        </>
      }
    >
      <div className="wizenFormStack">
        <TextField
          label="Nome completo"
          value={name}
          onValueChange={setName}
          maxLength={255}
          required
          autoComplete="name"
        />
        <EmailField
          label="E-mail"
          value={email}
          onValueChange={setEmail}
          maxLength={255}
          required
        />
      </div>
    </Modal>
  );
}

export function EditPersonDialog({
  name: initialName,
  email: initialEmail,
  busy,
  onClose,
  onSubmit,
}: {
  name: string;
  email: string;
  busy: boolean;
  onClose: () => void;
  onSubmit: (payload: {
    nomeCompleto: string;
    email: string;
  }) => Promise<boolean>;
}) {
  const [name, setName] = useState(initialName ?? "");
  const [email, setEmail] = useState(initialEmail ?? "");
  const valid = Boolean(name.trim() && email.trim());

  return (
    <Modal
      open
      title="Editar dados da conta"
      description="Altere somente os dados de identificação necessários."
      onClose={() => {
        if (!busy) onClose();
      }}
      closeOnEscape={!busy}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={busy}>
            Cancelar
          </Button>
          <Button
            variant="primary"
            loading={busy}
            disabled={!valid}
            onClick={async () => {
              if (
                await onSubmit({
                  nomeCompleto: name.trim(),
                  email: email.trim(),
                })
              )
                onClose();
            }}
          >
            Salvar alterações
          </Button>
        </>
      }
    >
      <div className="wizenFormStack">
        <TextField
          label="Nome completo"
          value={name}
          onValueChange={setName}
          maxLength={255}
          required
        />
        <EmailField
          label="E-mail"
          value={email}
          onValueChange={setEmail}
          maxLength={255}
          required
        />
      </div>
    </Modal>
  );
}

export function ChangeRoleDialog({
  initialRole,
  busy,
  onClose,
  onSubmit,
}: {
  initialRole: Cargo;
  busy: boolean;
  onClose: () => void;
  onSubmit: (
    role: Cargo,
    reason: string,
    confirmAdmin: boolean,
  ) => Promise<boolean>;
}) {
  const [role, setRole] = useState<Cargo>(initialRole);
  const [reason, setReason] = useState("");
  const [confirmAdmin, setConfirmAdmin] = useState(false);
  const adminReady = role !== "ADMIN" || confirmAdmin;

  return (
    <Modal
      open
      title="Alterar perfil e permissões"
      description="A alteração afeta as capacidades da conta. Revise o perfil atual e o novo perfil antes de confirmar."
      onClose={() => {
        if (!busy) onClose();
      }}
      closeOnEscape={!busy}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={busy}>
            Cancelar
          </Button>
          <Button
            variant="primary"
            loading={busy}
            disabled={!adminReady}
            onClick={async () => {
              if (await onSubmit(role, reason.trim(), confirmAdmin)) onClose();
            }}
          >
            Atualizar perfil
          </Button>
        </>
      }
    >
      <div className="wizenFormStack">
        <SelectField
          label="Novo perfil"
          value={role}
          onValueChange={(value) => setRole(value as Cargo)}
        >
          <option value="USER">Cliente</option>
          <option value="CLIENTE">Cliente</option>
          <option value="TECNICO">Técnico</option>
          <option value="ADMIN">Administrador</option>
        </SelectField>
        <TextareaField
          label="Motivo da alteração"
          value={reason}
          onValueChange={setReason}
          maxLength={500}
          helpText="Use uma justificativa objetiva para a trilha administrativa."
        />
        {role === "ADMIN" ? (
          <CheckboxField
            label="Confirmo que esta pessoa deve receber acesso de Administrador."
            checked={confirmAdmin}
            onCheckedChange={setConfirmAdmin}
          />
        ) : null}
      </div>
    </Modal>
  );
}

export function ReasonActionDialog({
  title,
  description,
  confirmLabel,
  variant = "danger",
  reasonLabel,
  reasonRequired = false,
  busy,
  onClose,
  onConfirm,
}: {
  title: string;
  description: string;
  confirmLabel: string;
  variant?: ButtonVariant;
  reasonLabel?: string;
  reasonRequired?: boolean;
  busy: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<boolean>;
}) {
  const [reason, setReason] = useState("");
  const canConfirm = !reasonRequired || Boolean(reason.trim());

  return (
    <Modal
      open
      title={title}
      description={description}
      onClose={() => {
        if (!busy) onClose();
      }}
      closeOnEscape={!busy}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={busy}>
            Cancelar
          </Button>
          <Button
            variant={variant}
            loading={busy}
            disabled={!canConfirm}
            onClick={async () => {
              if (await onConfirm(reason.trim())) onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {reasonLabel ? (
        <TextareaField
          label={reasonLabel}
          value={reason}
          onValueChange={setReason}
          maxLength={500}
          required={reasonRequired}
        />
      ) : (
        <p>Revise a consequência acima antes de continuar.</p>
      )}
    </Modal>
  );
}
