/** Export default: `SummaryPanel`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel SummaryPanel, responsável pela interface e interação do domínio Summary Panel.
 *
 * @remarks
 * Contratos principais: `SummaryPanel`.
 */
import { Button } from "../../../design-system";
import PhysicalLocationNotice from "../../../components/physical/PhysicalLocationNotice";
import { GRAVIDADES } from "../constants/homePanel.constants";
import type { FiltroGravidade, ResumoPainel } from "../types/homePanel.types";
import styles from "./accountPrivacy.module.css";

type Props = {
  resumo: ResumoPainel;
  filtro: FiltroGravidade;
  onFiltro: (f: FiltroGravidade) => void;
};

export default function SummaryPanel({ resumo, filtro, onFiltro }: Props) {
  return (
    <>
      <section className={styles.summaryGrid} aria-label="Resumo operacional">
        <article>
          <span>Atendimentos totais</span>
          <strong>{resumo.total}</strong>
          <small>{resumo.ativos} ativos</small>
        </article>
        <article>
          <span>Na fila online</span>
          <strong>{resumo.fila}</strong>
          <small>aguardando atendimento</small>
        </article>
        <article>
          <span>G4/G5 prioridade</span>
          <strong>{resumo.altaPrioridade}</strong>
          <small>alta e muito alta</small>
        </article>
        <article>
          <span>Aguardando entrega</span>
          <strong>{resumo.aguardandoEntrega}</strong>
          <small>prazo físico em curso</small>
        </article>
      </section>

      <PhysicalLocationNotice context="entrega" compact />

      <section className={styles.filterBar}>
        <div>
          <strong>Filtrar por gravidade</strong>
          <span>Filtro aplicado à listagem</span>
        </div>

        <div className={styles.gravityFilters}>
          <Button
            type="button"
            className={filtro === "TODAS" ? styles.filterActive : ""}
            onClick={() => onFiltro("TODAS")}
          >
            Todas
          </Button>

          {GRAVIDADES.map((g) => (
            <Button
              type="button"
              key={g.nivel}
              data-g={g.nivel}
              className={filtro === g.nivel ? styles.filterActive : ""}
              onClick={() => onFiltro(g.nivel)}
              title={g.rotulo}
            >
              G{g.nivel}
            </Button>
          ))}
        </div>
      </section>
    </>
  );
}
