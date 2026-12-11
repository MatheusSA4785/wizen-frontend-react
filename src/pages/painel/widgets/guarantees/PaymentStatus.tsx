/**
 * Implementa o componente de painel PaymentStatus, responsável pela interface e interação do domínio Payment Status.
 *
 * @remarks
 * Contratos principais: `PaymentStatus`.
 */
import { safeExternalUrl } from "../../../../shared/security/safeExternalUrl";
import { Button } from "../../../../design-system";
import type { Cobranca } from "../../types/homePanel.types";
import { moedaBRL } from "../../utils/homePanel.utils";
import OwnerIdentity from "../OwnerIdentity";
import styles from "../guarantees.module.css";
import sharedStyles from "../shared.module.css";

type Props = {
  payment: Cobranca;
  showOwner: boolean;
  canManagePayments: boolean;
  canConfirm: boolean;
  busy: boolean;
  blockedMessage?: string | null;
  onConfirm: (id: number) => void;
  onExpire: (id: number) => void;
  onFail: (id: number) => void;
};

export function PaymentStatus({
  payment,
  showOwner,
  canManagePayments,
  canConfirm,
  busy,
  blockedMessage,
  onConfirm,
  onExpire,
  onFail,
}: Props) {
  return (
    <div className={styles.warrantyPaymentBox}>
      <OwnerIdentity
        owner={payment.proprietario}
        visible={showOwner}
        compact
        label="Proprietário da cobrança"
      />
      <div className={styles.paymentText}>
        <span>Pagamento da garantia</span>
        <strong>{moedaBRL(payment.valorCentavos)}</strong>
        {payment.provider === "MERCADO_PAGO" ? (
          <small>Pagamento Mercado Pago disponível.</small>
        ) : payment.pixCopiaCola ? (
          <small>PIX disponível para copiar e pagar.</small>
        ) : payment.ticketUrl ? (
          <small>Link de pagamento disponível.</small>
        ) : (
          <small>Cobrança sandbox aguardando pagamento.</small>
        )}
      </div>
      {payment.pixCopiaCola ? (
        <code className={styles.pixCode}>{payment.pixCopiaCola}</code>
      ) : null}
      {(() => {
        const safeTicketUrl = safeExternalUrl(payment.ticketUrl);
        return safeTicketUrl ? (
          <a
            className={styles.paymentLink}
            href={safeTicketUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Abrir pagamento
          </a>
        ) : null;
      })()}
      {canManagePayments &&
      payment.provider === "SANDBOX" &&
      payment.status === "PENDENTE" ? (
        <div className={sharedStyles.sandboxBox}>
          <strong>Simulação de pagamento (ADMIN)</strong>
          <p>Nenhum valor real é movimentado nesta versão.</p>
          <div className={sharedStyles.actionRow}>
            {canConfirm ? (
              <Button
                variant="primary"
                size="sm"
                disabled={busy}
                onClick={() => onConfirm(payment.id)}
              >
                Simular confirmação
              </Button>
            ) : null}
            <Button
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() => onExpire(payment.id)}
            >
              Simular expiração
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() => onFail(payment.id)}
            >
              Simular falha
            </Button>
          </div>
          {!canConfirm && blockedMessage ? (
            <small className={styles.mutedHint}>{blockedMessage}</small>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
