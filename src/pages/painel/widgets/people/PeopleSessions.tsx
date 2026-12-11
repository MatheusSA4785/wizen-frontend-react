/**
 * Implementa o componente de painel PeopleSessions, responsável pela interface e interação do domínio People Sessions.
 *
 * @remarks
 * Contratos principais: `PeopleSessions`.
 */
import { Heading } from "../../../../design-system";
import type { AdminSession } from "../../types/homePanel.types";
import { dataHora } from "../../utils/homePanel.utils";
import OwnerIdentity from "../OwnerIdentity";
import styles from "../peopleManagement.module.css";

type Props = { sessions: AdminSession[] };

export function PeopleSessions({ sessions }: Props) {
  if (sessions.length === 0) return null;

  return (
    <div className={styles.managementSubsection}>
      <Heading level={4}>Acessos recentes</Heading>
      {sessions.map((session) => (
        <div key={session.id} className={styles.compactRecord}>
          <OwnerIdentity
            owner={session.proprietario}
            visible
            compact
            label="Proprietário da sessão"
          />
          <strong>{session.active ? "Ativo" : "Encerrado"}</strong>
          <span>{dataHora(session.createdAt)}</span>
          <small>
            {session.revokedReason ||
              (session.active ? "Acesso em uso" : "Encerrado")}
          </small>
        </div>
      ))}
    </div>
  );
}
