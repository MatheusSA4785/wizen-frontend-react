/** Export default: `FinancialCard`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel FinancialCard, responsável pela interface e interação do domínio Financial Card.
 *
 * @remarks
 * Contratos principais: `FinancialCard`. Integrações de biblioteca: `react`.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Heading } from "../../../design-system";
import { isConflict } from "../../../services/apiClient";
import { useContextualActions } from "../hooks/useContextualActions";
import { usePermissions } from "../permissions/usePermissions";
import { PERMISSOES } from "../permissions/permission.types";
import { getPagamentoActions } from "../services/action-availability.service";
import {
  aprovarOrcamento,
  cancelarOrcamento,
  cancelarPagamento,
  confirmarPagamentoSandbox,
  criarOrcamento,
  expirarPagamentoSandbox,
  falharPagamentoSandbox,
  listarOrcamentos,
  obterPagamento,
  publicarOrcamento,
  recusarOrcamento,
  reemitirCobrancaReparo,
} from "../services/commercial.service";
import type {
  ActionMapResponse,
  Cobranca,
  EstadoAtendimento,
  Orcamento,
} from "../types/homePanel.types";
import {
  budgetValidityBounds,
  isBudgetValidityAllowed,
  toBudgetValidityIso,
} from "../utils/dateInput";
import {
  canConfirmPayment,
  canCreateBudgetVersion,
  canReissueRepairCharge,
  shouldShowFinancialCard,
} from "./contextualUi.logic";
import { BudgetSection } from "./financial/BudgetSection";
import { CommercialActions } from "./financial/CommercialActions";
import { FinancialModals } from "./financial/FinancialModals";
import { PaymentSection } from "./financial/PaymentSection";
import sharedStyles from "./shared.module.css";

type Props = {
  atendimentoId: number;
  estado: EstadoAtendimento;
  isOwner: boolean;
  showOwner: boolean;
  atendimentoActions: ActionMapResponse["actions"];
  reloadAtendimentoActions: () => void;
  onUpdated: () => void;
};
type FinancialModal = "create" | "reject" | null;

const cents = (value: string) => {
  const n = Number(value.replace(/[^\d,.-]/g, "").replace(",", "."));
  return Number.isFinite(n) ? Math.round(n * 100) : 0;
};
export default function FinancialCard({
  atendimentoId,
  estado,
  isOwner,
  showOwner,
  atendimentoActions,
  reloadAtendimentoActions,
  onUpdated,
}: Props) {
  const { can, ready } = usePermissions([
    PERMISSOES.VIEW_ORCAMENTO,
    PERMISSOES.CREATE_ORCAMENTO,
    PERMISSOES.PUBLISH_ORCAMENTO,
    PERMISSOES.CANCEL_ORCAMENTO,
    PERMISSOES.APPROVE_OWN_ORCAMENTO,
    PERMISSOES.REJECT_OWN_ORCAMENTO,
    PERMISSOES.VIEW_COBRANCA,
    PERMISSOES.MANAGE_PAYMENTS,
  ]);
  const [items, setItems] = useState<Orcamento[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rev, setRev] = useState(0);
  const [form, setForm] = useState({
    valor: "",
    validade: "",
    descricao: "",
    observacao: "",
  });
  const [motivo, setMotivo] = useState("");
  const [modal, setModal] = useState<FinancialModal>(null);

  const validityBounds = budgetValidityBounds();
  const invalidValidity =
    Boolean(form.validade) && !isBudgetValidityAllowed(form.validade);

  const canView = can(PERMISSOES.VIEW_ORCAMENTO);
  const canCreate = can(PERMISSOES.CREATE_ORCAMENTO);
  const canPublish = can(PERMISSOES.PUBLISH_ORCAMENTO);
  const canCancelBudget = can(PERMISSOES.CANCEL_ORCAMENTO);
  const canApproveOwn = isOwner && can(PERMISSOES.APPROVE_OWN_ORCAMENTO);
  const canRejectOwn = isOwner && can(PERMISSOES.REJECT_OWN_ORCAMENTO);
  const canViewCharge = can(PERMISSOES.VIEW_COBRANCA);
  const canManagePayments = can(PERMISSOES.MANAGE_PAYMENTS);

  useEffect(() => {
    if (!ready || !canView) return;
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      setLoading(true);
      setError(null);
      void listarOrcamentos(atendimentoId)
        .then((value) => {
          if (active) setItems(value);
        })
        .catch((cause) => {
          if (active)
            setError(
              cause instanceof Error
                ? cause.message
                : "Não foi possível carregar o orçamento.",
            );
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    });
    return () => {
      active = false;
    };
  }, [atendimentoId, canView, ready, rev]);

  const latest = useMemo(
    () => [...items].sort((a, b) => b.version - a.version)[0],
    [items],
  );
  const payment: Cobranca | null = latest?.cobranca ?? null;
  const paymentId = payment?.id ?? null;

  useEffect(() => {
    if (payment?.provider !== "MERCADO_PAGO" || payment.status !== "PENDENTE") {
      return;
    }

    let active = true;
    const intervalId = window.setInterval(() => {
      void obterPagamento(payment.id)
        .then((updated) => {
          if (!active) return;
          if (updated.status !== payment.status || updated.paidAt !== payment.paidAt) {
            setRev((value) => value + 1);
          }
        })
        .catch(() => undefined);
    }, 5000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [payment?.id, payment?.paidAt, payment?.provider, payment?.status]);
  const loadPaymentActions = useCallback(
    () =>
      paymentId
        ? getPagamentoActions(paymentId)
        : Promise.resolve({ actions: {} }),
    [paymentId],
  );
  const paymentActions = useContextualActions(
    loadPaymentActions,
    Boolean(paymentId && ready && canView && canManagePayments),
  );

  const canCreateHere =
    canCreate && estado === "EM_ANALISE_VIABILIDADE_TECNICA";
  const canCreateNewVersion =
    canCreateHere && canCreateBudgetVersion(latest?.status ?? null);
  const showCard = shouldShowFinancialCard({
    canView,
    hasBudget: items.length > 0,
    canCreate: canCreateHere,
    estado,
  });
  const canConfirm = payment
    ? canConfirmPayment({
        canManagePayments,
        status: payment.status,
        contextualAllowed:
          paymentActions.actions.CONFIRMAR_PAGAMENTO?.allowed === true,
      })
    : false;
  const canReissue = canReissueRepairCharge({
    canManagePayments,
    contextualAllowed:
      atendimentoActions.REEMITIR_COBRANCA_REPARO?.allowed === true,
  });

  if (!ready || !canView) return null;
  if (loading && !canCreateHere) return null;
  if (!loading && !showCard) return null;

  function isOrcamento(value: unknown): value is Orcamento {
    return (
      typeof value === "object" &&
      value !== null &&
      "id" in value &&
      "status" in value
    );
  }

  async function run(
    allowed: boolean,
    fn: () => Promise<unknown>,
    onSuccess?: (result: unknown) => void,
  ) {
    if (busy || !allowed) return;
    setBusy(true);
    setError(null);
    try {
      const result = await fn();
      onSuccess?.(result);
      setRev((value) => value + 1);
      paymentActions.reload();
      reloadAtendimentoActions();
      setModal(null);
      onUpdated();
    } catch (cause) {
      if (isConflict(cause)) {
        setRev((value) => value + 1);
        paymentActions.reload();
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
          <span className={sharedStyles.eyebrow}>Orçamento</span>
          <Heading level={3}>Orçamento e pagamento</Heading>
        </div>
        <CommercialActions
          hasPayment={Boolean(payment)}
          canViewCharge={canViewCharge}
          canCreateNewVersion={canCreateNewVersion}
          onCreateBudget={() => setModal("create")}
        />
      </div>

      {loading ? (
        <div className={sharedStyles.loadingLine}>Carregando…</div>
      ) : (
        <>
          <BudgetSection
            items={items}
            latest={latest}
            showOwner={showOwner}
            busy={busy}
            canPublish={canPublish}
            canCancelBudget={canCancelBudget}
            canApproveOwn={canApproveOwn}
            canRejectOwn={canRejectOwn}
            onPublish={(budgetId) =>
              void run(canPublish, () => publicarOrcamento(budgetId))
            }
            onCancelBudget={(budgetId) =>
              void run(canCancelBudget, () => cancelarOrcamento(budgetId))
            }
            onApprove={(budgetId) =>
              void run(
                canApproveOwn,
                () => aprovarOrcamento(budgetId),
                (result) => {
                  if (!isOrcamento(result)) return;
                  setItems((current) =>
                    current.map((item) =>
                      item.id === result.id ? result : item,
                    ),
                  );
                },
              )
            }
            onReject={() => setModal("reject")}
          />
          <PaymentSection
            payment={payment}
            showOwner={showOwner}
            canViewCharge={canViewCharge}
            canManagePayments={canManagePayments}
            canConfirm={canConfirm}
            canReissue={canReissue}
            busy={busy}
            onConfirm={(paymentId) =>
              void run(canConfirm, () => confirmarPagamentoSandbox(paymentId))
            }
            onExpire={(paymentId) =>
              void run(canManagePayments, () =>
                expirarPagamentoSandbox(paymentId),
              )
            }
            onFail={(paymentId) =>
              void run(canManagePayments, () =>
                falharPagamentoSandbox(paymentId),
              )
            }
            onCancel={(paymentId) =>
              void run(canManagePayments, () => cancelarPagamento(paymentId))
            }
            onReissue={() =>
              latest &&
              void run(canReissue, () => reemitirCobrancaReparo(latest.id))
            }
          />
        </>
      )}

      {error ? (
        <div className={sharedStyles.errorBox} role="alert">
          {error}
        </div>
      ) : null}

      <FinancialModals
        modal={modal}
        atendimentoId={atendimentoId}
        busy={busy}
        form={form}
        validityBounds={validityBounds}
        invalidValidity={invalidValidity}
        canSaveDraft={
          cents(form.valor) >= 1 &&
          Boolean(form.descricao.trim()) &&
          !invalidValidity
        }
        motivo={motivo}
        canSubmitReject={Boolean(motivo.trim() && latest)}
        onClose={() => setModal(null)}
        onFormChange={setForm}
        onSaveDraft={() =>
          void run(canCreateNewVersion, () =>
            criarOrcamento(atendimentoId, {
              valorCentavos: cents(form.valor),
              descricao: form.descricao.trim(),
              observacaoInterna: form.observacao.trim() || null,
              validadeAte: toBudgetValidityIso(form.validade),
            }),
          )
        }
        onMotivoChange={setMotivo}
        onSubmitReject={() =>
          latest &&
          void run(canRejectOwn, () =>
            recusarOrcamento(latest.id, motivo.trim()),
          )
        }
      />
    </section>
  );
}
