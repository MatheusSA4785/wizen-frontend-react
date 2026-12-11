/** Export default: `GuaranteeCard`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel GuaranteeCard, responsável pela interface e interação do domínio Guarantee Card.
 *
 * @remarks
 * Contratos principais: `GuaranteeCard`. Integrações de biblioteca: `react`.
 */
import { useEffect, useState } from "react";
import PhysicalLocationNotice from "../../../components/physical/PhysicalLocationNotice";
import { Button, Heading } from "../../../design-system";
import { isConflict } from "../../../services/apiClient";
import { usePermissions } from "../permissions/usePermissions";
import { PERMISSOES } from "../permissions/permission.types";
import {
  buildCourtesyPayload,
  buildWarrantyOfferPayload,
} from "../services/guarantee.contract";
import {
  aceitarOferta,
  cancelarOferta,
  concederCortesia,
  criarOferta,
  listarOfertas,
  obterGarantiasAtendimento,
} from "../services/guarantee.service";
import {
  confirmarPagamentoSandbox,
  expirarPagamentoSandbox,
  falharPagamentoSandbox,
} from "../services/commercial.service";
import type {
  ActionMapResponse,
  Garantia,
  OfertaGarantia,
  PlanoGarantia,
} from "../types/homePanel.types";
import {
  canAcceptWarrantyOffer,
  canCancelWarrantyOffer,
  canGrantCourtesy,
  canOfferWarranty,
  shouldShowGuaranteeCard,
} from "./contextualUi.logic";
import { CoverageActions } from "./guarantees/CoverageActions";
import { GuaranteeCardModals } from "./guarantees/GuaranteeCardModals";
import { GuaranteeSummary } from "./guarantees/GuaranteeSummary";
import styles from "./guarantees.module.css";
import sharedStyles from "./shared.module.css";

type Props = {
  id: number;
  isOwner: boolean;
  showOwner: boolean;
  atendimentoActions: ActionMapResponse["actions"];
  reloadAtendimentoActions: () => void;
  onUpdated: () => void;
};
type WarrantyModal = "offer" | "courtesy" | null;

const cents = (value: string) => {
  const n = Number(value.replace(/[^\d,.-]/g, "").replace(",", "."));
  return Number.isFinite(n) ? Math.round(n * 100) : 0;
};
export default function GuaranteeCard({
  id,
  isOwner,
  showOwner,
  atendimentoActions,
  reloadAtendimentoActions,
  onUpdated,
}: Props) {
  const { can, ready } = usePermissions([
    PERMISSOES.VIEW_WARRANTY,
    PERMISSOES.ACCEPT_OWN_WARRANTY,
    PERMISSOES.MANAGE_PAYMENTS,
    PERMISSOES.CANCEL_WARRANTY_OFFER,
    PERMISSOES.OFFER_WARRANTY,
    PERMISSOES.GRANT_WARRANTY_COURTESY,
  ]);
  const [guarantees, setGuarantees] = useState<Garantia[]>([]);
  const [offers, setOffers] = useState<OfertaGarantia[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [version, setVersion] = useState(0);
  const [modal, setModal] = useState<WarrantyModal>(null);
  const [offer, setOffer] = useState({
    plano: "BASICO" as PlanoGarantia,
    valor: "",
    validadeDias: "7",
    observacao: "",
  });
  const [courtesy, setCourtesy] = useState({
    plano: "BASICO" as PlanoGarantia,
    observacao: "",
  });

  const canView = can(PERMISSOES.VIEW_WARRANTY);
  const canOffer = canOfferWarranty({
    hasPermission: can(PERMISSOES.OFFER_WARRANTY),
    contextualAllowed: atendimentoActions.OFERTAR_GARANTIA?.allowed === true,
  });
  const canCourtesy = canGrantCourtesy({
    hasPermission: can(PERMISSOES.GRANT_WARRANTY_COURTESY),
    contextualAllowed:
      atendimentoActions.CONCEDER_GARANTIA_CORTESIA?.allowed === true,
  });
  const canAcceptOwn = canAcceptWarrantyOffer({
    hasPermission: can(PERMISSOES.ACCEPT_OWN_WARRANTY),
    isOwner,
    contextualAllowed: atendimentoActions.ACEITAR_GARANTIA?.allowed === true,
  });
  const canManagePayments = can(PERMISSOES.MANAGE_PAYMENTS);
  const canConfirmWarrantyPayment =
    canManagePayments &&
    atendimentoActions.CONFIRMAR_PAGAMENTO?.allowed === true;

  const canCancel = canCancelWarrantyOffer({
    hasPermission: can(PERMISSOES.CANCEL_WARRANTY_OFFER),
    contextualAllowed:
      atendimentoActions.CANCELAR_OFERTA_GARANTIA?.allowed === true,
  });

  useEffect(() => {
    if (!ready || !canView) return;
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      setLoading(true);
      setError(null);
      void Promise.allSettled([
        obterGarantiasAtendimento(id),
        listarOfertas(id),
      ])
        .then(([guaranteeResult, offerResult]) => {
          if (!active) return;
          setGuarantees(
            guaranteeResult.status === "fulfilled" ? guaranteeResult.value : [],
          );
          setOffers(
            offerResult.status === "fulfilled" ? offerResult.value : [],
          );
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    });
    return () => {
      active = false;
    };
  }, [canView, id, ready, version]);

  useEffect(() => {
    const hasPendingMercadoPago = offers.some(
      (item) =>
        item.status === "AGUARDANDO_PAGAMENTO" &&
        item.cobranca?.provider === "MERCADO_PAGO" &&
        item.cobranca.status === "PENDENTE",
    );
    if (!ready || !canView || !hasPendingMercadoPago) return;

    let active = true;
    const intervalId = window.setInterval(() => {
      void listarOfertas(id)
        .then((updated) => {
          if (!active) return;
          const current = JSON.stringify(offers.map((item) => [item.id, item.status, item.cobranca?.status, item.cobranca?.paidAt]));
          const next = JSON.stringify(updated.map((item) => [item.id, item.status, item.cobranca?.status, item.cobranca?.paidAt]));
          if (current !== next) setOffers(updated);
        })
        .catch(() => undefined);
    }, 5000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [canView, id, offers, ready]);

  const hasRelevantAction =
    canOffer ||
    canCourtesy ||
    canAcceptOwn ||
    canConfirmWarrantyPayment ||
    canCancel ||
    atendimentoActions.ABRIR_SINISTRO?.allowed === true;
  const showCard = shouldShowGuaranteeCard({
    canView,
    hasGuarantee: guarantees.length > 0,
    hasOffer: offers.length > 0,
    hasRelevantAction,
  });
  const validadeDias = Number.parseInt(offer.validadeDias, 10);
  const validOfferDays =
    Number.isInteger(validadeDias) && validadeDias >= 1 && validadeDias <= 30;

  if (!ready || !canView) return null;
  if (loading && !hasRelevantAction) return null;
  if (!loading && !showCard) return null;

  async function run(allowed: boolean, fn: () => Promise<unknown>) {
    if (busy || !allowed) return;
    setBusy(true);
    setError(null);
    try {
      await fn();
      setVersion((value) => value + 1);
      reloadAtendimentoActions();
      setModal(null);
      onUpdated();
    } catch (cause) {
      if (isConflict(cause)) {
        setVersion((value) => value + 1);
        reloadAtendimentoActions();
        onUpdated();
      }
      setError(
        cause instanceof Error
          ? cause.message
          : "Não foi possível concluir a ação.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={sharedStyles.domainCard}>
      <div className={sharedStyles.domainHeader}>
        <div>
          <span className={sharedStyles.eyebrow}>Garantia</span>
          <Heading level={3}>Proteção após o serviço</Heading>
        </div>
        <div className={sharedStyles.actionRow}>
          {canOffer ? (
            <Button
              variant="primary"
              size="sm"
              onClick={() => setModal("offer")}
            >
              Ofertar garantia
            </Button>
          ) : null}
          {canCourtesy ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setModal("courtesy")}
            >
              Conceder cortesia
            </Button>
          ) : null}
        </div>
      </div>
      <PhysicalLocationNotice context="garantia" compact />
      {loading ? (
        <div className={sharedStyles.loadingLine}>Carregando…</div>
      ) : (
        <div className={styles.compactList}>
          <CoverageActions
            offers={offers}
            showOwner={showOwner}
            busy={busy}
            canAcceptOwn={canAcceptOwn}
            canCancel={canCancel}
            canManagePayments={canManagePayments}
            canConfirmWarrantyPayment={canConfirmWarrantyPayment}
            confirmBlockedMessage={
              atendimentoActions.CONFIRMAR_PAGAMENTO?.message
            }
            onAccept={(offerId) =>
              void run(canAcceptOwn, () => aceitarOferta(offerId))
            }
            onCancel={(offerId) =>
              void run(canCancel, () => cancelarOferta(offerId))
            }
            onConfirmPayment={(paymentId) =>
              void run(canConfirmWarrantyPayment, () =>
                confirmarPagamentoSandbox(paymentId),
              )
            }
            onExpirePayment={(paymentId) =>
              void run(canManagePayments, () =>
                expirarPagamentoSandbox(paymentId),
              )
            }
            onFailPayment={(paymentId) =>
              void run(canManagePayments, () =>
                falharPagamentoSandbox(paymentId),
              )
            }
          />
          <GuaranteeSummary guarantees={guarantees} showOwner={showOwner} />
        </div>
      )}
      {error ? (
        <div className={sharedStyles.errorBox} role="alert">
          {error}
        </div>
      ) : null}

      <GuaranteeCardModals
        atendimentoId={id}
        modal={modal}
        busy={busy}
        offer={offer}
        courtesy={courtesy}
        validOfferDays={validOfferDays}
        canCreateOffer={cents(offer.valor) >= 1 && validOfferDays}
        onClose={() => setModal(null)}
        onOfferChange={setOffer}
        onCourtesyChange={setCourtesy}
        onSubmitOffer={() => {
          if (!validOfferDays) return;
          const payload = buildWarrantyOfferPayload({
            plano: offer.plano,
            valorCentavos: cents(offer.valor),
            validadeDias,
            observacao: offer.observacao,
          });
          void run(canOffer, () => criarOferta(id, payload));
        }}
        onSubmitCourtesy={() => {
          const payload = buildCourtesyPayload(courtesy);
          void run(canCourtesy, () => concederCortesia(id, payload));
        }}
      />
    </section>
  );
}
