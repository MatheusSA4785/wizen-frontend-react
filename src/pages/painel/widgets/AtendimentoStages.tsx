/** Export default: `AtendimentoStages`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel AtendimentoStages, responsável pela interface e interação do domínio Atendimento Stages.
 *
 * @remarks
 * Contratos principais: `AtendimentoStages`.
 */
import { Heading } from "../../../design-system";
import { ESTADOS_ATENDIMENTO } from "../constants/homePanel.constants";
import type {
  EstadoAtendimento,
  HistoricoEvento,
} from "../types/homePanel.types";
import {
  estadoEhTerminal,
  estadosVisitados,
  percentualFluxo,
  statusLabel,
} from "../utils/homePanel.utils";
import styles from "./AtendimentoStages.module.css";
import sharedStyles from "./shared.module.css";
type Props = {
  estado: EstadoAtendimento;
  historico?: HistoricoEvento[];
  compacto?: boolean;
};
export default function AtendimentoStages({
  estado,
  historico = [],
  compacto = false,
}: Props) {
  const visitados = estadosVisitados(estado, historico);
  const pct = percentualFluxo(estado);
  if (compacto)
    return (
      <div
        className={styles.stageCompact}
        aria-label={`Etapa atual: ${statusLabel(estado)}`}
      >
        <div className={styles.stageCompactHeader}>
          <span>Etapa atual</span>
          <strong>{statusLabel(estado)}</strong>
        </div>
        <div className={styles.stageProgressTrack}>
          <span style={{ width: `${pct}%` }} />
        </div>
        <div className={styles.stageCompactEnds}>
          <span>Aberto</span>
          <span>
            {estadoEhTerminal(estado)
              ? statusLabel(estado)
              : `${pct}% do fluxo principal`}
          </span>
        </div>
      </div>
    );
  return (
    <section
      className={styles.stagesPanel}
      aria-label="16 etapas do atendimento"
    >
      <div className={sharedStyles.sectionTitle}>
        <div>
          <Heading level={3}>Fluxo do atendimento</Heading>
          <p>
            16 estados oficiais, com a etapa atual e o histórico registrados
            pelo sistema.
          </p>
        </div>
        <span>{statusLabel(estado)}</span>
      </div>
      <div className={styles.mainStages}>
        {ESTADOS_ATENDIMENTO.map((etapa) => (
          <article
            key={etapa.valor}
            className={
              etapa.tipo === "TERMINAL"
                ? styles.terminalStageItem
                : styles.stageItem
            }
            data-current={etapa.valor === estado ? "true" : undefined}
            data-visited={visitados.has(etapa.valor) ? "true" : undefined}
            data-terminal={etapa.tipo === "TERMINAL" ? "true" : undefined}
          >
            <div className={styles.stageNumber}>{etapa.ordem}</div>
            <div className={styles.stageText}>
              <strong>{etapa.rotulo}</strong>
              <span>{etapa.descricao}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
