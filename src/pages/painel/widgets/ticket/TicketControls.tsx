/**
 * Implementa o componente de painel TicketControls, responsável pela interface e interação do domínio Ticket Controls.
 *
 * @remarks
 * Contratos principais: `TicketControls`.
 */
import { Button, Heading } from "../../../../design-system";
import { GRAVIDADES } from "../../constants/homePanel.constants";
import type {
  Atendimento,
  EstadoAtendimento,
} from "../../types/homePanel.types";
import {
  gravidadeEhClassificada,
  nivelGravidade,
  statusLabel,
  transicoesPermitidas,
} from "../../utils/homePanel.utils";
import styles from "./TicketControls.module.css";

type Props = {
  atendimento: Atendimento;
  saving: boolean;
  canClassify: boolean;
  canReclassify: boolean;
  canUpdateStatus: boolean;
  canOverrideStatus: boolean;
  onClassify: (level: 1 | 2 | 3 | 4 | 5) => void;
  onMove: (state: EstadoAtendimento) => void;
};

const TERMINAL_OVERRIDE: EstadoAtendimento[] = [
  "CANCELADO",
  "EXPIRADO",
  "ENCERRADO_INVIABILIDADE_TECNICA_REPARO",
];

export function TicketControls({
  atendimento,
  saving,
  canClassify,
  canReclassify,
  canUpdateStatus,
  canOverrideStatus,
  onClassify,
  onMove,
}: Props) {
  const canSetGravity =
    atendimento.estado === "EM_ANALISE"
      ? canClassify
      : ["CLASSIFICADO", "AGUARDANDO_ATENDIMENTO"].includes(atendimento.estado)
        ? canClassify && canReclassify
        : false;

  const nextStates = transicoesPermitidas(atendimento.estado).filter((next) => {
    if (!canUpdateStatus) return false;
    // A classificação inicial é um comando especializado: define gravidade e avança
    // EM_ANALISE -> CLASSIFICADO de forma atômica no backend.
    if (atendimento.estado === "EM_ANALISE" && next === "CLASSIFICADO")
      return false;
    if (TERMINAL_OVERRIDE.includes(next)) return canOverrideStatus;
    return true;
  });

  if (!canSetGravity && nextStates.length === 0) return null;

  return (
    <section className={styles.adminControls}>
      <div className={styles.adminControlHeader}>
        <div>
          <Heading level={3}>Ações disponíveis</Heading>
          <p>
            Capacidade e situação são verificadas novamente no momento da
            execução.
          </p>
        </div>
        {saving ? <span>Sincronizando…</span> : null}
      </div>

      {canSetGravity ? (
        <div className={styles.controlBlock}>
          <span>
            {atendimento.estado === "EM_ANALISE"
              ? "Classificar gravidade"
              : "Reclassificar gravidade"}
          </span>
          <div className={styles.gravityActions}>
            {GRAVIDADES.map((gravity) => {
              const current =
                gravidadeEhClassificada(atendimento) &&
                nivelGravidade(atendimento.gravidade) === gravity.nivel;
              return (
                <Button
                  type="button"
                  variant={current ? "primary" : "secondary"}
                  size="sm"
                  key={gravity.nivel}
                  disabled={saving}
                  data-g={gravity.nivel}
                  aria-pressed={current}
                  aria-label={`G${gravity.nivel} ${gravity.rotulo}`}
                  onClick={() => onClassify(gravity.nivel)}
                >
                  G{gravity.nivel} <small>{gravity.rotulo}</small>
                </Button>
              );
            })}
          </div>
        </div>
      ) : null}

      {nextStates.length > 0 ? (
        <div className={styles.controlBlock}>
          <span>Próxima etapa</span>
          <div className={styles.statusActions}>
            {nextStates.map((state) => (
              <Button
                type="button"
                key={state}
                variant={
                  TERMINAL_OVERRIDE.includes(state) ? "danger" : "secondary"
                }
                disabled={saving}
                onClick={() => onMove(state)}
              >
                {statusLabel(state)}
              </Button>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
