/**
 * Implementa o componente de painel PeopleAudit, responsável pela interface e interação do domínio People Audit.
 *
 * @remarks
 * Contratos principais: `PeopleAudit`.
 */
import { Heading } from "../../../../design-system";
import type { AdminAuditEvent } from "../../types/homePanel.types";
import { dataHora } from "../../utils/homePanel.utils";
import OwnerIdentity from "../OwnerIdentity";
import styles from "../peopleManagement.module.css";

function eventLabel(value: string): string {
  return value
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/^./, (c) => c.toUpperCase());
}

type Props = { audit: AdminAuditEvent[] };

export function PeopleAudit({ audit }: Props) {
  if (audit.length === 0) return null;

  return (
    <div className={styles.managementSubsection}>
      <Heading level={4}>Histórico administrativo</Heading>
      {audit.map((event) => (
        <div key={event.id} className={styles.compactRecord}>
          <OwnerIdentity
            owner={event.proprietario}
            visible
            compact
            label="Proprietário do evento"
          />
          <strong>{eventLabel(event.eventType)}</strong>
          <span>{dataHora(event.createdAt)}</span>
          <small>{event.details || "Alteração registrada."}</small>
        </div>
      ))}
    </div>
  );
}
