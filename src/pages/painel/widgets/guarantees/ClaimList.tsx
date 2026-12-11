/** Export default: `ClaimList`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel ClaimList, responsável pela interface e interação do domínio Claim List.
 *
 * @remarks
 * Contratos principais: `ClaimList`.
 */
import { Button } from "../../../../design-system";
import type { ActionMapResponse, Sinistro } from "../../types/homePanel.types";
import { protocolo } from "../../utils/homePanel.utils";
import { canAnalyzeWarrantyClaim } from "../contextualUi.logic";
import OwnerIdentity from "../OwnerIdentity";
import styles from "../guarantees.module.css";
import sharedStyles from "../shared.module.css";

type Props = {
  claims: Sinistro[];
  showOwner: boolean;
  canAnalyzeClaim: boolean;
  claimActionsById: Record<number, ActionMapResponse["actions"]>;
  busy: number | null;
  onOpenTicket?: (id: number) => void;
  onAnalyze: (claim: Sinistro) => void;
};

export default function ClaimList({
  claims,
  showOwner,
  canAnalyzeClaim,
  claimActionsById,
  busy,
  onOpenTicket,
  onAnalyze,
}: Props) {
  return (
    <div className={styles.dataList}>
      {claims.map((claim) => (
        <article className={styles.dataCard} key={claim.id}>
          <OwnerIdentity
            owner={claim.proprietario}
            visible={showOwner}
            label="Proprietário do pedido de cobertura"
          />
          <div className={sharedStyles.dataCardHeader}>
            <div>
              <span>
                Pedido #{claim.id} · {protocolo(claim.atendimentoOrigemId)}
              </span>
              <strong>
                {claim.estado === "NAO_CONTEMPLADO_PELA_COBERTURA"
                  ? "Não contemplado pela cobertura"
                  : claim.estado.replaceAll("_", " ")}
              </strong>
            </div>
            <span className={sharedStyles.statusBadge}>{claim.estado}</span>
          </div>
          <p>{claim.descricao || "Sem descrição adicional."}</p>
          <div className={sharedStyles.actionRow}>
            {claim.atendimentoGeradoId ? (
              <Button
                variant="ghost"
                onClick={() => onOpenTicket?.(claim.atendimentoGeradoId!)}
              >
                Abrir {protocolo(claim.atendimentoGeradoId)}
              </Button>
            ) : null}
            {canAnalyzeWarrantyClaim({
              hasPermission: canAnalyzeClaim,
              contextualAllowed:
                claimActionsById[claim.id]?.ANALISAR_SINISTRO?.allowed === true,
            }) ? (
              <Button
                variant="primary"
                disabled={busy !== null}
                onClick={() => onAnalyze(claim)}
              >
                Analisar pedido
              </Button>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
