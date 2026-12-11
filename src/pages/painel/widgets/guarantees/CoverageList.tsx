/** Export default: `CoverageList`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel CoverageList, responsável pela interface e interação do domínio Coverage List.
 *
 * @remarks
 * Contratos principais: `CoverageList`.
 */
import { Button, Heading } from "../../../../design-system";
import type { ActionMapResponse, Garantia } from "../../types/homePanel.types";
import { dataHora, protocolo } from "../../utils/homePanel.utils";
import { canOpenWarrantyClaim } from "../contextualUi.logic";
import OwnerIdentity from "../OwnerIdentity";
import styles from "../guarantees.module.css";
import sharedStyles from "../shared.module.css";

type Props = {
  warranties: Garantia[];
  showOwner: boolean;
  canOpenOwnClaim: boolean;
  canViewGlobal: boolean;
  warrantyActionsById: Record<number, ActionMapResponse["actions"]>;
  busy: number | null;
  onOpenClaim: (warranty: Garantia) => void;
  onOpenTicket?: (id: number) => void;
};

export default function CoverageList({
  warranties,
  showOwner,
  canOpenOwnClaim,
  canViewGlobal,
  warrantyActionsById,
  busy,
  onOpenClaim,
  onOpenTicket,
}: Props) {
  if (warranties.length === 0) return null;
  return (
    <div className={styles.dataList}>
      <Heading level={3}>Garantias</Heading>
      {warranties.map((warranty) => (
        <article className={styles.dataCard} key={`g-${warranty.id}`}>
          <OwnerIdentity
            owner={warranty.proprietario}
            visible={showOwner}
            label="Proprietário da garantia"
          />
          <div className={sharedStyles.dataCardHeader}>
            <div>
              <span>
                {protocolo(warranty.atendimentoId)} ·{" "}
                {warranty.plano || "Garantia"}
              </span>
              <strong>{warranty.status}</strong>
            </div>
            <span>
              {dataHora(warranty.inicioVigencia)} →{" "}
              {dataHora(warranty.fimVigencia)}
            </span>
          </div>
          <div
            className={`${sharedStyles.actionRow} ${styles.guaranteeActionRow}`}
          >
            {canOpenWarrantyClaim({
              hasPermission: canOpenOwnClaim,
              isOwner: !canViewGlobal,
              contextualAllowed:
                warrantyActionsById[warranty.id]?.ABRIR_SINISTRO?.allowed ===
                true,
            }) ? (
              <Button
                variant="primary"
                disabled={busy !== null}
                onClick={() => onOpenClaim(warranty)}
              >
                Abrir pedido de cobertura
              </Button>
            ) : null}
            <Button
              variant="ghost"
              onClick={() => onOpenTicket?.(warranty.atendimentoId)}
            >
              Abrir atendimento de origem
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
