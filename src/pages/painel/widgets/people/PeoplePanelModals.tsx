/**
 * Agrupador de modais de confirmação e edição de `PeopleManagementPanel`.
 */
import type { AdminUserDetail, Cargo } from "../../types/homePanel.types";
import type { PendingPersonAction } from "./peopleActionBuilders";
import {
  ChangeRoleDialog,
  CreateTechnicianDialog,
  EditPersonDialog,
  ReasonActionDialog,
} from "./PeopleDialogs";

type Props = {
  busy: boolean;
  detail: AdminUserDetail | null;
  createOpen: boolean;
  editOpen: boolean;
  roleOpen: boolean;
  pendingAction: PendingPersonAction | null;
  onCloseCreate: () => void;
  onCreateTechnician: (name: string, email: string) => Promise<boolean>;
  onCloseEdit: () => void;
  onEditPerson: (payload: { nomeCompleto: string; email: string }) => Promise<boolean>;
  onCloseRole: () => void;
  onChangeRole: (
    role: Cargo,
    reason: string,
    confirmAdmin: boolean,
  ) => Promise<boolean>;
  onClosePending: () => void;
};

export function PeoplePanelModals({
  busy,
  detail,
  createOpen,
  editOpen,
  roleOpen,
  pendingAction,
  onCloseCreate,
  onCreateTechnician,
  onCloseEdit,
  onEditPerson,
  onCloseRole,
  onChangeRole,
  onClosePending,
}: Props) {
  return (
    <>
      {createOpen ? (
        <CreateTechnicianDialog
          busy={busy}
          onClose={onCloseCreate}
          onSubmit={onCreateTechnician}
        />
      ) : null}

      {editOpen && detail ? (
        <EditPersonDialog
          key={`edit-${detail.id}`}
          name={detail.nomeCompleto}
          email={detail.email}
          busy={busy}
          onClose={onCloseEdit}
          onSubmit={onEditPerson}
        />
      ) : null}

      {roleOpen && detail ? (
        <ChangeRoleDialog
          key={`role-${detail.id}`}
          initialRole={detail.cargo}
          busy={busy}
          onClose={onCloseRole}
          onSubmit={onChangeRole}
        />
      ) : null}

      {pendingAction ? (
        <ReasonActionDialog
          key={pendingAction.key}
          title={pendingAction.title}
          description={pendingAction.description}
          confirmLabel={pendingAction.confirmLabel}
          variant={pendingAction.variant}
          reasonLabel={pendingAction.reasonLabel}
          reasonRequired={pendingAction.reasonRequired}
          busy={busy}
          onClose={onClosePending}
          onConfirm={pendingAction.execute}
        />
      ) : null}
    </>
  );
}
