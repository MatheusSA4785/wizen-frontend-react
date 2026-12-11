/**
 * Implementa o componente de painel PeopleDetail, responsável pela interface e interação do domínio People Detail.
 *
 * @remarks
 * Contratos principais: `PeopleDetail`.
 */
import { Button, Heading } from "../../../../design-system";
import type {
  AdminAuditEvent,
  AdminSession,
  AdminUserDetail,
} from "../../types/homePanel.types";
import { cargoLabel, dataHora } from "../../utils/homePanel.utils";
import styles from "../peopleManagement.module.css";
import sharedStyles from "../shared.module.css";
import { PeopleAudit } from "./PeopleAudit";
import { accountLabel } from "./peopleLabels";
import { PeopleSessions } from "./PeopleSessions";

type Props = {
  selectedId: number | null;
  detail: AdminUserDetail | null;
  technicians: boolean;
  sessions: AdminSession[];
  audit: AdminAuditEvent[];
  canManage: boolean;
  canChangeRole: boolean;
  canManageTechnicians: boolean;
  canResetCredentials: boolean;
  canRevokeSessions: boolean;
  canViewAudit: boolean;
  onEdit: () => void;
  onChangeRole: () => void;
  onPromote: (detail: AdminUserDetail) => void;
  onRevokeSessions: (detail: AdminUserDetail) => void;
  onRegenerateCredential: (detail: AdminUserDetail) => void;
  onRevokeCredential: (detail: AdminUserDetail) => void;
  onResetCredentials: (detail: AdminUserDetail) => void;
  onToggleAccount: (detail: AdminUserDetail) => void;
};

export function PeopleDetail({
  selectedId,
  detail,
  technicians,
  sessions,
  audit,
  canManage,
  canChangeRole,
  canManageTechnicians,
  canResetCredentials,
  canRevokeSessions,
  canViewAudit,
  onEdit,
  onChangeRole,
  onPromote,
  onRevokeSessions,
  onRegenerateCredential,
  onRevokeCredential,
  onResetCredentials,
  onToggleAccount,
}: Props) {
  return (
    <div className={styles.managementDetail}>
      {!selectedId ? (
        <div className={sharedStyles.emptyState}>
          Selecione uma pessoa para ver e gerenciar a conta.
        </div>
      ) : null}
      {selectedId && !detail ? (
        <div className={sharedStyles.loadingLine}>Abrindo detalhes…</div>
      ) : null}
      {detail ? (
        <>
          <div className={styles.managementDetailHeader}>
            <div>
              <span>{cargoLabel(detail.cargo)}</span>
              <Heading level={3}>{detail.nomeCompleto}</Heading>
              <p>{detail.email}</p>
            </div>
            <span className={sharedStyles.statusBadge}>
              {accountLabel(detail.accountStatus)}
            </span>
          </div>

          <div className={sharedStyles.detailGrid}>
            <div>
              <span>Criada em</span>
              <strong>{dataHora(detail.createdAt)}</strong>
            </div>
            <div>
              <span>Acessos ativos</span>
              <strong>{detail.sessions?.activeSessions ?? 0}</strong>
            </div>
            <div>
              <span>Troca de senha pendente</span>
              <strong>{detail.mustChangePassword ? "Sim" : "Não"}</strong>
            </div>
          </div>

          <div className={styles.managementActions}>
            {canManage ? (
              <Button variant="secondary" onClick={onEdit}>
                Editar dados
              </Button>
            ) : null}
            {!technicians && canChangeRole ? (
              <Button variant="secondary" onClick={onChangeRole}>
                Alterar perfil
              </Button>
            ) : null}
            {!technicians &&
            canManageTechnicians &&
            (detail.cargo === "USER" || detail.cargo === "CLIENTE") ? (
              <Button variant="secondary" onClick={() => onPromote(detail)}>
                Tornar técnico
              </Button>
            ) : null}
            {canRevokeSessions ? (
              <Button
                variant="secondary"
                onClick={() => onRevokeSessions(detail)}
              >
                Encerrar acessos atuais
              </Button>
            ) : null}
            {canResetCredentials && technicians ? (
              <>
                <Button
                  variant="secondary"
                  onClick={() => onRegenerateCredential(detail)}
                >
                  Gerar nova senha temporária
                </Button>
                <Button
                  variant="danger"
                  onClick={() => onRevokeCredential(detail)}
                >
                  Revogar acesso
                </Button>
              </>
            ) : null}
            {canResetCredentials && !technicians ? (
              <Button
                variant="secondary"
                onClick={() => onResetCredentials(detail)}
              >
                Redefinir senha de acesso
              </Button>
            ) : null}
            {canManage ? (
              <Button
                variant={
                  detail.accountStatus === "DISABLED" ? "primary" : "danger"
                }
                onClick={() => onToggleAccount(detail)}
              >
                {detail.accountStatus === "DISABLED"
                  ? "Reativar conta"
                  : "Desativar conta"}
              </Button>
            ) : null}
          </div>

          {!technicians ? <PeopleSessions sessions={sessions} /> : null}
          {!technicians && canViewAudit ? <PeopleAudit audit={audit} /> : null}
        </>
      ) : null}
    </div>
  );
}
