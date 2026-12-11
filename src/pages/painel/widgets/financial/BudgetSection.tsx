/**
 * Implementa o componente de painel BudgetSection, responsável pela interface e interação do domínio Budget Section.
 *
 * @remarks
 * Contratos principais: `BudgetSection`.
 */
import { Button } from "../../../../design-system";
import type { Orcamento } from "../../types/homePanel.types";
import { dataHora, moedaBRL } from "../../utils/homePanel.utils";
import OwnerIdentity from "../OwnerIdentity";
import styles from "../financial.module.css";
import sharedStyles from "../shared.module.css";
import { financialStatusLabel } from "./financialLabels";

type Props = {
  items: Orcamento[];
  latest?: Orcamento;
  showOwner: boolean;
  busy: boolean;
  canPublish: boolean;
  canCancelBudget: boolean;
  canApproveOwn: boolean;
  canRejectOwn: boolean;
  onPublish: (id: number) => void;
  onCancelBudget: (id: number) => void;
  onApprove: (id: number) => void;
  onReject: () => void;
};

export function BudgetSection({
  items,
  latest,
  showOwner,
  busy,
  canPublish,
  canCancelBudget,
  canApproveOwn,
  canRejectOwn,
  onPublish,
  onCancelBudget,
  onApprove,
  onReject,
}: Props) {
  return (
    <>
      {latest ? (
        <>
          <OwnerIdentity
            owner={latest.proprietario}
            visible={showOwner}
            label="Proprietário do orçamento"
          />
          <div className={styles.financialSummary}>
            <div>
              <span>Versão</span>
              <strong>#{latest.version}</strong>
            </div>
            <div>
              <span>Valor</span>
              <strong>{moedaBRL(latest.valorCentavos)}</strong>
            </div>
            <div>
              <span>Situação</span>
              <strong>{financialStatusLabel(latest.status)}</strong>
            </div>
            <div>
              <span>Validade</span>
              <strong>{dataHora(latest.validadeAte)}</strong>
            </div>
            <p>{latest.descricao}</p>
          </div>
        </>
      ) : (
        <div className={sharedStyles.emptyState}>
          Nenhum orçamento disponível.
        </div>
      )}

      {latest?.status === "RASCUNHO" && (canPublish || canCancelBudget) ? (
        <div className={sharedStyles.actionRow}>
          {canPublish ? (
            <Button
              variant="primary"
              disabled={busy}
              onClick={() => onPublish(latest.id)}
            >
              Disponibilizar ao cliente
            </Button>
          ) : null}
          {canCancelBudget ? (
            <Button
              variant="danger"
              disabled={busy}
              onClick={() => onCancelBudget(latest.id)}
            >
              Cancelar orçamento
            </Button>
          ) : null}
        </div>
      ) : null}

      {latest?.status === "PUBLICADO" && (canApproveOwn || canRejectOwn) ? (
        <div className={sharedStyles.actionRow}>
          {canApproveOwn ? (
            <Button
              variant="primary"
              disabled={busy}
              onClick={() => onApprove(latest.id)}
            >
              Aprovar orçamento
            </Button>
          ) : null}
          {canRejectOwn ? (
            <Button variant="secondary" disabled={busy} onClick={onReject}>
              Recusar orçamento
            </Button>
          ) : null}
        </div>
      ) : null}

      {items.length > 1 ? (
        <details className={styles.historyAccordion}>
          <summary>Versões anteriores ({items.length - 1})</summary>
          {items
            .filter((item) => item.id !== latest?.id)
            .map((item) => (
              <div key={item.id}>
                <span>
                  #{item.version} · {financialStatusLabel(item.status)}
                </span>
                <strong>{moedaBRL(item.valorCentavos)}</strong>
              </div>
            ))}
        </details>
      ) : null}
    </>
  );
}
