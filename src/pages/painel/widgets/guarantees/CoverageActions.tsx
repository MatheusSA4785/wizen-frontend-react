/**
 * Implementa o componente de painel CoverageActions, responsável pela interface e interação do domínio Coverage Actions.
 *
 * @remarks
 * Contratos principais: `CoverageActions`.
 */
import { Button } from "../../../../design-system";
import type { OfertaGarantia } from "../../types/homePanel.types";
import { dataHora, moedaBRL } from "../../utils/homePanel.utils";
import OwnerIdentity from "../OwnerIdentity";
import styles from "../guarantees.module.css";
import { guaranteeStatusLabel } from "./guaranteeLabels";
import { PaymentStatus } from "./PaymentStatus";

type Props = {
  offers: OfertaGarantia[];
  showOwner: boolean;
  busy: boolean;
  canAcceptOwn: boolean;
  canCancel: boolean;
  canManagePayments: boolean;
  canConfirmWarrantyPayment: boolean;
  confirmBlockedMessage?: string | null;
  onAccept: (id: number) => void;
  onCancel: (id: number) => void;
  onConfirmPayment: (id: number) => void;
  onExpirePayment: (id: number) => void;
  onFailPayment: (id: number) => void;
};

export function CoverageActions({ offers, showOwner, busy, canAcceptOwn, canCancel, canManagePayments, canConfirmWarrantyPayment, confirmBlockedMessage, onAccept, onCancel, onConfirmPayment, onExpirePayment, onFailPayment }: Props) {
  return (
    <>
      {offers.map((item) => (
        <article key={`o${item.id}`}>
          <OwnerIdentity owner={item.proprietario} visible={showOwner} compact label="Proprietário da oferta" />
          <div className={styles.compactMeta}>
            <span>Oferta · {item.plano}</span>
            <strong>{moedaBRL(item.valorCentavos)} · {guaranteeStatusLabel(item.status)}</strong>
            <small>Válida até {dataHora(item.validadeAte)} · {item.vigenciaDias} dias</small>
          </div>
          <div className={styles.compactActions}>
            {item.status === "OFERECIDA" && canAcceptOwn ? <Button variant="primary" size="sm" disabled={busy} onClick={() => onAccept(item.id)}>Aceitar</Button> : null}
            {["OFERECIDA", "AGUARDANDO_PAGAMENTO"].includes(item.status) && canCancel ? <Button variant="danger" size="sm" disabled={busy} onClick={() => onCancel(item.id)}>Cancelar oferta</Button> : null}
          </div>
          {item.status === "AGUARDANDO_PAGAMENTO" && item.cobranca ? (
            <PaymentStatus
              payment={item.cobranca}
              showOwner={showOwner}
              canManagePayments={canManagePayments}
              canConfirm={canConfirmWarrantyPayment}
              busy={busy}
              blockedMessage={confirmBlockedMessage}
              onConfirm={onConfirmPayment}
              onExpire={onExpirePayment}
              onFail={onFailPayment}
            />
          ) : null}
        </article>
      ))}
    </>
  );
}
