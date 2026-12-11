/**
 * Implementa o componente de painel PaymentSection, responsável pela interface e interação do domínio Payment Section.
 *
 * @remarks
 * Contratos principais: `PaymentSection`.
 */
import { safeExternalUrl } from "../../../../shared/security/safeExternalUrl";
import { Button } from "../../../../design-system";
import type { Cobranca } from "../../types/homePanel.types";
import { dataHora, moedaBRL } from "../../utils/homePanel.utils";
import OwnerIdentity from "../OwnerIdentity";
import styles from "../financial.module.css";
import sharedStyles from "../shared.module.css";
import { financialStatusLabel } from "./financialLabels";

type Props = {
  payment: Cobranca | null;
  showOwner: boolean;
  canViewCharge: boolean;
  canManagePayments: boolean;
  canConfirm: boolean;
  canReissue: boolean;
  busy: boolean;
  onConfirm: (id: number) => void;
  onExpire: (id: number) => void;
  onFail: (id: number) => void;
  onCancel: (id: number) => void;
  onReissue: () => void;
};

export function PaymentSection({
  payment,
  showOwner,
  canViewCharge,
  canManagePayments,
  canConfirm,
  canReissue,
  busy,
  onConfirm,
  onExpire,
  onFail,
  onCancel,
  onReissue,
}: Props) {
  if (!payment || !canViewCharge) return null;
  return (
    <div className={styles.paymentBox}>
      <OwnerIdentity
        owner={payment.proprietario}
        visible={showOwner}
        compact
        label="Proprietário da cobrança"
      />
      <div className={sharedStyles.dataCardHeader}>
        <div>
          <span>Cobrança #{payment.id}</span>
          <strong>{financialStatusLabel(payment.status)}</strong>
        </div>
        <strong>{moedaBRL(payment.valorCentavos)}</strong>
      </div>
      <p>
        Validade: {dataHora(payment.expiresAt)}
        {payment.paidAt ? ` · confirmado em ${dataHora(payment.paidAt)}` : ""}
      </p>
      <div className={sharedStyles.sandboxBox}>
        {payment.provider === "MERCADO_PAGO" ? (
          <>
            <strong>Pagamento Mercado Pago</strong>
            {payment.ticketUrl && payment.status === "PAGA" ? (
              <p>O pagamento foi conclúido com sucesso.</p>
            ) : (
              <p>Conclua o pagamento pelo checkout seguro.</p>
            )}

            {payment.pixCopiaCola || payment.qrCode ? (
              <code>{payment.pixCopiaCola || payment.qrCode}</code>
            ) : null}
            {(() => {
              const safeTicketUrl = safeExternalUrl(payment.ticketUrl);
              return safeTicketUrl && payment.status === "PENDENTE" ? (
                <div className={sharedStyles.actionRow}>
                  <a
                    className={styles.paymentLink}
                    href={safeTicketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Pagar agora
                  </a>
                </div>
              ) : null;
            })()}
            {canManagePayments && payment.status === "PENDENTE" ? (
              <div className={sharedStyles.actionRow}>
                <Button
                  variant="danger"
                  disabled={busy}
                  onClick={() => onCancel(payment.id)}
                >
                  Cancelar cobrança
                </Button>
              </div>
            ) : null}
          </>
        ) : (
          <>
            <strong>Simulação de pagamento</strong>
            <p>Nenhum valor real é movimentado nesta versão.</p>
            {payment.pixCopiaCola || payment.qrCode ? (
              <code>{payment.pixCopiaCola || payment.qrCode}</code>
            ) : null}
            {canManagePayments && payment.status === "PENDENTE" ? (
              <div className={sharedStyles.actionRow}>
                {canConfirm ? (
                  <Button
                    variant="primary"
                    disabled={busy}
                    onClick={() => onConfirm(payment.id)}
                  >
                    Simular confirmação
                  </Button>
                ) : null}
                <Button
                  variant="secondary"
                  disabled={busy}
                  onClick={() => onExpire(payment.id)}
                >
                  Simular expiração
                </Button>
                <Button
                  variant="secondary"
                  disabled={busy}
                  onClick={() => onFail(payment.id)}
                >
                  Simular falha
                </Button>
                <Button
                  variant="danger"
                  disabled={busy}
                  onClick={() => onCancel(payment.id)}
                >
                  Cancelar cobrança
                </Button>
              </div>
            ) : null}
          </>
        )}
        {canReissue ? (
          <div className={sharedStyles.actionRow}>
            <Button variant="primary" disabled={busy} onClick={onReissue}>
              Reemitir cobrança
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
