/** Export default: `AtendimentoTable`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel AtendimentoTable, responsável pela interface e interação do domínio Atendimento Table.
 *
 * @remarks
 * Contratos principais: `AtendimentoTable`. Integrações de biblioteca: `react`.
 */
import { Button, Heading } from "../../../design-system";
import type { MouseEvent } from "react";
import PhysicalLocationNotice from "../../../components/physical/PhysicalLocationNotice";
import OwnerIdentity from "./OwnerIdentity";
import type { Atendimento, Pagina } from "../types/homePanel.types";
import {
  dataHora,
  gravidadeEhClassificada,
  gravidadeLabel,
  nivelGravidade,
  numeroEtapa,
  statusLabel,
} from "../utils/homePanel.utils";
import styles from "./AtendimentoTable.module.css";
import sharedStyles from "./shared.module.css";

type Props = {
  atendimentos: Atendimento[];
  pagina: Pagina<Atendimento>;
  loading: boolean;
  selecionado: number | null;
  clientMode?: boolean;
  showOwner?: boolean;
  onSelecionar: (a: Atendimento) => void;
  onAnterior: () => void;
  onProxima: () => void;
};

function FieldLabel({ children }: { children: string }) {
  return <span className={styles.fieldLabel}>{children}</span>;
}

export default function AtendimentoTable({
  atendimentos,
  pagina,
  loading,
  selecionado,
  clientMode = false,
  showOwner = false,
  onSelecionar,
  onAnterior,
  onProxima,
}: Props) {
  const ownerLabel = showOwner ? "Proprietário" : "Cliente";

  return (
    <section className={styles.tableCard}>
      <div className={styles.tableHeading}>
        <div>
          <Heading level={2}>
            {clientMode ? "Seus protocolos" : "Fila / atendimentos"}
          </Heading>
          <span>
            {clientMode
              ? "Aqui aparecem somente os protocolos vinculados à sua conta."
              : "A lista é carregada aos poucos para permanecer rápida mesmo com muitos atendimentos."}
          </span>
        </div>
        <strong>{atendimentos.length} nesta página</strong>
      </div>

      <div className={styles.tableLocation}>
        <PhysicalLocationNotice context="atendimento" compact />
      </div>

      {loading ? (
        <div className={styles.emptyCell}>Atualizando dados…</div>
      ) : atendimentos.length === 0 ? (
        <div className={styles.emptyCell}>
          Nenhum atendimento encontrado nesta página.
        </div>
      ) : (
        <ul
          className={styles.attendanceList}
          aria-label="Lista de atendimentos"
        >
            {atendimentos.map((atendimento) => (
              <li
                key={atendimento.id}
                className={`${styles.attendanceItem} ${
                  selecionado === atendimento.id ? styles.selectedRow : ""
                }`}
                onClick={() => onSelecionar(atendimento)}
              >
                <div className={`${styles.itemField} ${styles.protocolField}`}>
                  <FieldLabel>Protocolo</FieldLabel>
                  <strong>AT-{String(atendimento.id).padStart(4, "0")}</strong>
                  <small title={atendimento.tituloProblema}>
                    {atendimento.tituloProblema}
                  </small>
                </div>

                <div className={`${styles.itemField} ${styles.severityField}`}>
                  <FieldLabel>Gravidade</FieldLabel>
                  {gravidadeEhClassificada(atendimento) ? (
                    <span
                      className={sharedStyles.gravityBadge}
                      data-g={nivelGravidade(atendimento.gravidade)}
                    >
                      {gravidadeLabel(atendimento.gravidade)}
                    </span>
                  ) : (
                    <span className={sharedStyles.pendingBadge}>A classificar</span>
                  )}
                </div>

                {!clientMode && (
                  <div className={`${styles.itemField} ${styles.ownerField}`}>
                    {showOwner ? (
                      <OwnerIdentity
                        owner={atendimento.proprietario}
                        visible={showOwner}
                        compact
                        label="Proprietário"
                        className={styles.ownerCard}
                      />
                    ) : (
                      <div className={styles.ownerFallback}>
                        <FieldLabel>{ownerLabel}</FieldLabel>
                        <strong title={atendimento.nomeCompleto}>
                          {atendimento.nomeCompleto}
                        </strong>
                        <small>Cadastro #{atendimento.idUsuario}</small>
                      </div>
                    )}
                  </div>
                )}

                <div className={`${styles.itemField} ${styles.equipmentField}`}>
                  <FieldLabel>Equipamento</FieldLabel>
                  <strong title={atendimento.tipoAparelho}>
                    {atendimento.tipoAparelho}
                  </strong>
                  <small title={atendimento.numeroDeSerie || "Sem nº de série"}>
                    {atendimento.numeroDeSerie || "Sem nº de série"}
                  </small>
                </div>

                <div className={`${styles.itemField} ${styles.openingField}`}>
                  <FieldLabel>Abertura</FieldLabel>
                  <strong>{dataHora(atendimento.createdAt)}</strong>
                </div>

                <div className={`${styles.itemField} ${styles.statusField}`}>
                  <FieldLabel>Etapa</FieldLabel>
                  <div className={styles.tableStatusCell}>
                    <span
                      className={sharedStyles.statusBadge}
                      data-status={atendimento.estado}
                      title={statusLabel(atendimento.estado)}
                    >
                      {statusLabel(atendimento.estado)}
                    </span>
                    <small>Etapa {numeroEtapa(atendimento.estado)}</small>
                  </div>
                </div>

                <div className={`${styles.itemField} ${styles.actionsField}`}>
                  <FieldLabel>Ações</FieldLabel>
                  <Button
                    className={styles.detailsButton}
                    type="button"
                    onClick={(event: MouseEvent<HTMLButtonElement>) => {
                      event.stopPropagation();
                      onSelecionar(atendimento);
                    }}
                  >
                    Detalhes
                  </Button>
                </div>
              </li>
            ))}
        </ul>
      )}

      <footer className={styles.pagination}>
        <span>
          Página {pagina.content.length === 0 && pagina.page === 0 ? 0 : pagina.page + 1}
        </span>

        <div className={styles.paginationActions}>
          <Button
            type="button"
            disabled={pagina.page <= 0 || loading}
            onClick={onAnterior}
          >
            Anterior
          </Button>
          <Button
            type="button"
            disabled={!pagina.hasNext || loading}
            onClick={onProxima}
          >
            Carregar próxima
          </Button>
        </div>
      </footer>
    </section>
  );
}
