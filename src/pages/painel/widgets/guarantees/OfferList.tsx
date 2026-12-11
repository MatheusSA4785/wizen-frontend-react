/** Export default: `OfferList`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel OfferList, responsável pela interface e interação do domínio Offer List.
 *
 * @remarks
 * Contratos principais: `OfferList`.
 */
import { safeExternalUrl } from "../../../../shared/security/safeExternalUrl";
import { Button, Heading } from "../../../../design-system";
import type {
  ActionMapResponse,
  OfertaGarantia,
} from "../../types/homePanel.types";
import { dataHora, moedaBRL, protocolo } from "../../utils/homePanel.utils";
import { canAcceptWarrantyOffer } from "../contextualUi.logic";
import OwnerIdentity from "../OwnerIdentity";
import styles from "../guarantees.module.css";
import sharedStyles from "../shared.module.css";

type Props = {
  offers: OfertaGarantia[];
  showOwner: boolean;
  canAcceptOwn: boolean;
  canViewGlobal: boolean;
  canManagePayments: boolean;
  offerActionsByAtendimentoId: Record<number, ActionMapResponse["actions"]>;
  paymentActionsById: Record<number, ActionMapResponse["actions"]>;
  busy: number | null;
  onAcceptOffer: (id: number) => void;
  onConfirmPayment: (id: number) => void;
  onExpirePayment: (id: number) => void;
  onFailPayment: (id: number) => void;
  onOpenTicket?: (id: number) => void;
};

export default function OfferList({
  offers,
  showOwner,
  canAcceptOwn,
  canViewGlobal,
  canManagePayments,
  offerActionsByAtendimentoId,
  paymentActionsById,
  busy,
  onAcceptOffer,
  onConfirmPayment,
  onExpirePayment,
  onFailPayment,
  onOpenTicket,
}: Props) {
  if (offers.length === 0) return null;

  return (
    <div className={styles.dataList}>
      <Heading level={3}>Ofertas</Heading>
      {offers.map((offer) => {
        const acceptAllowed = canAcceptWarrantyOffer({
          hasPermission: canAcceptOwn,
          isOwner: !canViewGlobal,
          contextualAllowed:
            offerActionsByAtendimentoId[offer.atendimentoId]?.ACEITAR_GARANTIA
              ?.allowed === true,
        });
        const charge = offer.cobranca;
        const confirmAllowed =
          charge != null &&
          paymentActionsById[charge.id]?.CONFIRMAR_PAGAMENTO?.allowed === true;
        return (
          <article className={styles.dataCard} key={`o-${offer.id}`}>
            <OwnerIdentity
              owner={offer.proprietario}
              visible={showOwner}
              label="Proprietário da oferta"
            />
            <div className={sharedStyles.dataCardHeader}>
              <div>
                <span>
                  {protocolo(offer.atendimentoId)} · {offer.plano || "Proteção"}
                </span>
                <strong>{moedaBRL(offer.valorCentavos)}</strong>
              </div>
              <span className={sharedStyles.statusBadge}>
                {offer.status.replaceAll("_", " ")}
              </span>
            </div>
            <p>
              Validade: {dataHora(offer.validadeAte)} · Vigência:{" "}
              {offer.vigenciaDias
                ? `${offer.vigenciaDias} dias`
                : "conforme oferta"}
            </p>

            {offer.status === "AGUARDANDO_PAGAMENTO" && charge ? (
              <div className={styles.warrantyPaymentBox}>
                <OwnerIdentity
                  owner={charge.proprietario}
                  visible={showOwner}
                  compact
                  label="Proprietário da cobrança"
                />
                <div className={styles.paymentText}>
                  <span>Pagamento da proteção</span>
                  <strong>{moedaBRL(charge.valorCentavos)}</strong>
                  <small>
                    {charge.pixCopiaCola
                      ? "PIX disponível para copiar e pagar."
                      : charge.ticketUrl
                        ? "Link de pagamento disponível."
                        : "Cobrança sandbox aguardando simulação administrativa."}
                  </small>
                </div>
                {charge.pixCopiaCola ? (
                  <code className={styles.pixCode}>{charge.pixCopiaCola}</code>
                ) : null}
                {(() => {
                  const safeTicketUrl = safeExternalUrl(charge.ticketUrl);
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
                {canManagePayments && charge.status === "PENDENTE" ? (
                  <div className={sharedStyles.sandboxBox}>
                    <strong>Simulação de pagamento (ADMIN)</strong>
                    <p>Nenhum valor real é movimentado nesta versão.</p>
                    <div className={sharedStyles.actionRow}>
                      {confirmAllowed ? (
                        <Button
                          variant="primary"
                          disabled={busy !== null}
                          onClick={() => onConfirmPayment(charge.id)}
                        >
                          Simular confirmação
                        </Button>
                      ) : null}
                      <Button
                        variant="secondary"
                        disabled={busy !== null}
                        onClick={() => onExpirePayment(charge.id)}
                      >
                        Simular expiração
                      </Button>
                      <Button
                        variant="secondary"
                        disabled={busy !== null}
                        onClick={() => onFailPayment(charge.id)}
                      >
                        Simular falha
                      </Button>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div
              className={`${sharedStyles.actionRow} ${styles.guaranteeActionRow}`}
            >
              {offer.status === "OFERECIDA" && acceptAllowed ? (
                <Button
                  variant="primary"
                  disabled={busy !== null}
                  onClick={() => onAcceptOffer(offer.id)}
                >
                  Aceitar oferta
                </Button>
              ) : null}
              <Button
                variant="ghost"
                onClick={() => onOpenTicket?.(offer.atendimentoId)}
              >
                Abrir atendimento de origem
              </Button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
