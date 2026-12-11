/**
 * Implementa o componente de painel TicketTimeline, responsável pela interface e interação do domínio Ticket Timeline.
 *
 * @remarks
 * Contratos principais: `TicketTimeline`.
 */
import { Heading } from "../../../../design-system";
import type { HistoricoEvento } from "../../types/homePanel.types";
import {
  dataHora,
  formatarDescricaoHistorico,
} from "../../utils/homePanel.utils";
import OwnerIdentity from "../OwnerIdentity";
import styles from "./TicketTimeline.module.css";
import sharedStyles from "../shared.module.css";

export function TicketTimeline({
  historico,
  showOwner,
}: {
  historico: HistoricoEvento[];
  showOwner: boolean;
}) {
  return (
    <section className={styles.timeline}>
      <div className={sharedStyles.sectionTitle}>
        <div>
          <Heading level={3}>Histórico do protocolo</Heading>
          <p>
            Eventos do atendimento e alterações persistidas, em ordem temporal.
          </p>
        </div>
        <span>{historico.length} evento(s)</span>
      </div>
      {historico.length === 0 ? (
        <p className={styles.muted}>
          Ainda não há eventos retornados para este protocolo.
        </p>
      ) : (
        historico.map((item) => (
          <article key={item.id}>
            <i />
            <div>
              <OwnerIdentity
                owner={item.proprietario}
                visible={showOwner}
                compact
                label="Proprietário do evento"
              />
              <span>
                {dataHora(item.createdAt)} ·{" "}
                {item.responsavel || "Sistema WIZEN"}
              </span>
              <strong>{formatarDescricaoHistorico(item)}</strong>
            </div>
          </article>
        ))
      )}
    </section>
  );
}
