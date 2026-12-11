/** Export default: `GarantiasPanel`, principal contrato consumível deste módulo. */
/**
 * Orquestra a listagem, pesquisa híbrida e ações contextuais de garantias,
 * ofertas comerciais e pedidos de cobertura.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Heading, Notice } from "../../../design-system";
import { isConflict } from "../../../services/apiClient";
import PhysicalLocationNotice from "../../../components/physical/PhysicalLocationNotice";
import { useHybridSearch } from "../hooks/useHybridSearch";
import { usePermissions } from "../permissions/usePermissions";
import { PERMISSOES } from "../permissions/permission.types";
import {
  getAtendimentoActions,
  getGarantiaActions,
  getPagamentoActions,
  getSinistroActions,
} from "../services/action-availability.service";
import {
  aceitarOferta,
  abrirSinistro,
  buscarGarantias,
  buscarOfertasGarantia,
  buscarSinistrosAdministrativos,
  decidirSinistro,
} from "../services/guarantee.service";
import { listarUsuarios } from "../services/admin.service";
import {
  confirmarPagamentoSandbox,
  expirarPagamentoSandbox,
  falharPagamentoSandbox,
} from "../services/commercial.service";
import type {
  ActionMapResponse,
  Atendimento,
  Garantia,
  OfertaGarantia,
  PlanoGarantia,
  Sinistro,
  SinistroStatus,
} from "../types/homePanel.types";
import ClaimList from "./guarantees/ClaimList";
import CoverageList from "./guarantees/CoverageList";
import GuaranteeActionDialogs from "./guarantees/GuaranteeActionDialogs";
import GuaranteeFilters from "./guarantees/GuaranteeFilters";
import OfferList from "./guarantees/OfferList";
import {
  loadActionsById,
  matchesClaim,
  matchesOffer,
  matchesWarranty,
  normalizeGuaranteeQuery,
} from "./guarantees/guaranteePanelHelpers";
import {
  useGuaranteeUserOptions,
  useMercadoPagoOfferPolling,
} from "./guarantees/useGuaranteeSupport";
import { WarrantyReferencePlans } from "./guarantees/WarrantyReferencePlans";
import styles from "./guarantees.module.css";
import sharedStyles from "./shared.module.css";

type Props = {
  currentUserId: number;
  atendimentos: Atendimento[];
  sinistros?: boolean;
  showOwner: boolean;
  onOpenTicket?: (id: number) => void;
};

type ActionRecord = Record<number, ActionMapResponse["actions"]>;

const PANEL_PERMISSIONS = [
  PERMISSOES.VIEW_WARRANTY,
  PERMISSOES.ACCEPT_OWN_WARRANTY,
  PERMISSOES.OPEN_OWN_WARRANTY_CLAIM,
  PERMISSOES.ANALYZE_WARRANTY_CLAIM,
  PERMISSOES.MANAGE_PAYMENTS,
  PERMISSOES.MANAGE_USERS,
  PERMISSOES.VIEW_GLOBAL_ATENDIMENTOS,
];

export default function GarantiasPanel({
  sinistros = false,
  showOwner,
  onOpenTicket,
}: Props) {
  const { can, ready } = usePermissions(PANEL_PERMISSIONS);
  const canView = can(PERMISSOES.VIEW_WARRANTY);
  const canAcceptOwn = can(PERMISSOES.ACCEPT_OWN_WARRANTY);
  const canOpenOwnClaim = can(PERMISSOES.OPEN_OWN_WARRANTY_CLAIM);
  const canAnalyzeClaim = can(PERMISSOES.ANALYZE_WARRANTY_CLAIM);
  const canManagePayments = can(PERMISSOES.MANAGE_PAYMENTS);
  const canFilterByUser = can(PERMISSOES.MANAGE_USERS);
  const canViewGlobal = can(PERMISSOES.VIEW_GLOBAL_ATENDIMENTOS);

  const warrantySearch = useHybridSearch(300);
  const claimSearch = useHybridSearch(300);
  const userSearch = useHybridSearch(250);
  const [planFilter, setPlanFilter] = useState<PlanoGarantia | "">("");
  const [claimStatus, setClaimStatus] = useState<SinistroStatus | "">("");
  const [warranties, setWarranties] = useState<Garantia[]>([]);
  const [offers, setOffers] = useState<OfertaGarantia[]>([]);
  const [claims, setClaims] = useState<Sinistro[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<number | null>(null);
  const [version, setVersion] = useState(0);
  const [claimModal, setClaimModal] = useState<Garantia | null>(null);
  const [claimText, setClaimText] = useState("");
  const [decisionModal, setDecisionModal] = useState<Sinistro | null>(null);
  const [decisionText, setDecisionText] = useState("");
  const [warrantyActionsById, setWarrantyActionsById] = useState<ActionRecord>({});
  const [offerActionsByAtendimentoId, setOfferActionsByAtendimentoId] = useState<ActionRecord>({});
  const [paymentActionsById, setPaymentActionsById] = useState<ActionRecord>({});
  const [claimActionsById, setClaimActionsById] = useState<ActionRecord>({});

  const {
    selectedUser,
    setSelectedUser,
    userFilterOptions,
    userLoading,
    selectUser,
  } = useGuaranteeUserOptions(
    ready && canFilterByUser,
    userSearch.committedQuery,
    listarUsuarios,
  );
  const selectedUserId = selectedUser?.id;

  useEffect(() => {
    if (!ready || !canView) return;
    if (sinistros && !canAnalyzeClaim) return;

    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      setLoading(true);
      setError(null);

      const load = async () => {
        if (sinistros) {
          const loadedClaims = await buscarSinistrosAdministrativos({
            search: claimSearch.committedQuery,
            status: claimStatus || undefined,
            usuarioId: selectedUserId,
          });
          if (!active) return;
          setClaims(loadedClaims);
          const eligibleIds = loadedClaims.filter((c) => c.estado === "EM_ANALISE").map((c) => c.id);
          const map = await loadActionsById(eligibleIds, getSinistroActions);
          if (active) setClaimActionsById(map);
          return;
        }

        const params = {
          search: warrantySearch.committedQuery,
          plano: planFilter || undefined,
          usuarioId: selectedUserId,
        };
        const [loadedWarranties, loadedOffers] = await Promise.all([
          buscarGarantias(params),
          buscarOfertasGarantia(params),
        ]);
        if (!active) return;
        setWarranties(loadedWarranties);
        setOffers(loadedOffers);

        const warrantyMap = await loadActionsById(loadedWarranties.map((i) => i.id), getGarantiaActions);
        if (active) setWarrantyActionsById(warrantyMap);

        if (canAcceptOwn) {
          const ids = loadedOffers.filter((o) => o.status === "OFERECIDA").map((o) => o.atendimentoId);
          const map = await loadActionsById(ids, getAtendimentoActions);
          if (active) setOfferActionsByAtendimentoId(map);
        }

        if (canManagePayments) {
          const chargeIds = loadedOffers
            .filter((o) => o.status === "AGUARDANDO_PAGAMENTO" && o.cobranca?.status === "PENDENTE")
            .map((o) => o.cobranca!.id);
          const map = await loadActionsById(chargeIds, getPagamentoActions);
          if (active) setPaymentActionsById(map);
        }
      };

      void load()
        .catch((cause) => {
          if (active) setError(cause instanceof Error ? cause.message : "Falha ao carregar garantias.");
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    });

    return () => {
      active = false;
    };
  }, [
    canAcceptOwn,
    canAnalyzeClaim,
    canManagePayments,
    canView,
    claimSearch.committedQuery,
    claimStatus,
    planFilter,
    ready,
    selectedUserId,
    sinistros,
    version,
    warrantySearch.committedQuery,
  ]);

  const pollOffers = useCallback(
    () =>
      buscarOfertasGarantia({
        search: warrantySearch.committedQuery,
        plano: planFilter || undefined,
        usuarioId: selectedUserId,
      }),
    [planFilter, selectedUserId, warrantySearch.committedQuery],
  );
  useMercadoPagoOfferPolling(ready && canView && !sinistros, offers, pollOffers, setOffers);

  const localWarrantyQuery = normalizeGuaranteeQuery(warrantySearch.query);
  const localClaimQuery = normalizeGuaranteeQuery(claimSearch.query);
  const visibleWarranties = useMemo(
    () => warranties.filter((item) => matchesWarranty(item, localWarrantyQuery)),
    [localWarrantyQuery, warranties],
  );
  const visibleOffers = useMemo(
    () => offers.filter((item) => matchesOffer(item, localWarrantyQuery)),
    [localWarrantyQuery, offers],
  );
  const visibleClaims = useMemo(
    () => claims.filter((item) => matchesClaim(item, localClaimQuery)),
    [claims, localClaimQuery],
  );

  function clearUserFilter(): void {
    setSelectedUser(null);
    userSearch.clear();
  }

  async function run(id: number, fn: () => Promise<unknown>): Promise<boolean> {
    if (busy !== null) return false;
    setBusy(id);
    setError(null);
    try {
      await fn();
      setVersion((current) => current + 1);
      return true;
    } catch (cause) {
      if (isConflict(cause)) setVersion((current) => current + 1);
      setError(cause instanceof Error ? cause.message : "Não foi possível concluir a ação.");
      return false;
    } finally {
      setBusy(null);
    }
  }

  if (!ready || !canView) return null;

  const userFilterProps = {
    canFilterByUser,
    userQuery: userSearch.query,
    onUserQueryChange: userSearch.setQuery,
    selectedUserId,
    selectedUser,
    userOptions: userFilterOptions,
    userLoading,
    onSelectUser: selectUser,
  };

  const dialogProps = {
    claimModal,
    claimText,
    onClaimTextChange: setClaimText,
    decisionModal,
    decisionText,
    onDecisionTextChange: setDecisionText,
    busy,
    onCloseClaim: () => setClaimModal(null),
    onCloseDecision: () => setDecisionModal(null),
    onSubmitClaim: (warranty: Garantia, description: string) =>
      run(warranty.id, () => abrirSinistro(warranty.id, description)),
    onSubmitDecision: (
      claim: Sinistro,
      status: Extract<SinistroStatus, "APROVADO" | "NAO_CONTEMPLADO_PELA_COBERTURA">,
      justification: string,
    ) => run(claim.id, () => decidirSinistro(claim.id, status, justification)),
  };

  if (sinistros) {
    if (!canAnalyzeClaim) return null;
    return (
      <section className={sharedStyles.modulePanel}>
        <span className={sharedStyles.eyebrow}>Gestão de cobertura</span>
        <Heading level={2}>Pedidos de cobertura</Heading>
        <p>Pesquise todos os pedidos de cobertura autorizados, sem depender da página atual de atendimentos.</p>
        <GuaranteeFilters
          mode="claims"
          query={claimSearch.query}
          onQueryChange={claimSearch.setQuery}
          claimStatus={claimStatus}
          onClaimStatusChange={setClaimStatus}
          {...userFilterProps}
          onClear={() => { claimSearch.clear(); setClaimStatus(""); clearUserFilter(); }}
        />
        <div className={styles.searchSummary} aria-live="polite">
          {loading ? "Atualizando resultados…" : `${visibleClaims.length} pedido(s) encontrado(s)`}
        </div>
        <PhysicalLocationNotice context="garantia" />
        {error ? <Notice tone="danger">{error}</Notice> : null}
        {loading ? (
          <div className={sharedStyles.loadingLine}>Carregando pedidos de cobertura…</div>
        ) : visibleClaims.length === 0 ? (
          <div className={sharedStyles.emptyState}>Nenhum pedido de cobertura corresponde à pesquisa atual.</div>
        ) : (
          <ClaimList
            claims={visibleClaims}
            showOwner={showOwner}
            canAnalyzeClaim={canAnalyzeClaim}
            claimActionsById={claimActionsById}
            busy={busy}
            onOpenTicket={onOpenTicket}
            onAnalyze={(claim) => { setDecisionText(""); setDecisionModal(claim); }}
          />
        )}
        <GuaranteeActionDialogs {...dialogProps} claimModal={null} />
      </section>
    );
  }

  return (
    <div className={sharedStyles.moduleStack}>
      <section className={sharedStyles.modulePanel}>
        <span className={sharedStyles.eyebrow}>Seguro de Garantia</span>
        <Heading level={2}>Cobertura e ofertas</Heading>
        <p>Pesquise garantias e ofertas por protocolo, identificador, cliente, equipamento, plano ou situação.</p>
        <GuaranteeFilters
          mode="warranties"
          query={warrantySearch.query}
          onQueryChange={warrantySearch.setQuery}
          planFilter={planFilter}
          onPlanFilterChange={setPlanFilter}
          {...userFilterProps}
          onClear={() => { warrantySearch.clear(); setPlanFilter(""); clearUserFilter(); }}
        />
        <div className={styles.searchSummary} aria-live="polite">
          {loading ? "Atualizando resultados…" : `${visibleWarranties.length + visibleOffers.length} item(ns) encontrado(s)`}
        </div>
        <PhysicalLocationNotice context="garantia" />
        {error ? <Notice tone="danger">{error}</Notice> : null}
        {loading ? <div className={sharedStyles.loadingLine}>Carregando garantias…</div> : null}
        {!loading ? (
          <>
            <OfferList
              offers={visibleOffers}
              showOwner={showOwner}
              canAcceptOwn={canAcceptOwn}
              canViewGlobal={canViewGlobal}
              canManagePayments={canManagePayments}
              offerActionsByAtendimentoId={offerActionsByAtendimentoId}
              paymentActionsById={paymentActionsById}
              busy={busy}
              onAcceptOffer={(id) => void run(id, () => aceitarOferta(id))}
              onConfirmPayment={(id) => void run(id, () => confirmarPagamentoSandbox(id))}
              onExpirePayment={(id) => void run(id, () => expirarPagamentoSandbox(id))}
              onFailPayment={(id) => void run(id, () => falharPagamentoSandbox(id))}
              onOpenTicket={onOpenTicket}
            />
            <CoverageList
              warranties={visibleWarranties}
              showOwner={showOwner}
              canOpenOwnClaim={canOpenOwnClaim}
              canViewGlobal={canViewGlobal}
              warrantyActionsById={warrantyActionsById}
              busy={busy}
              onOpenClaim={(warranty) => { setClaimText(""); setClaimModal(warranty); }}
              onOpenTicket={onOpenTicket}
            />
            {visibleWarranties.length === 0 && visibleOffers.length === 0 ? (
              <div className={sharedStyles.emptyState}>
                Nenhuma garantia ou oferta corresponde à pesquisa atual.
              </div>
            ) : null}
          </>
        ) : null}
      </section>
      <WarrantyReferencePlans />
      <GuaranteeActionDialogs {...dialogProps} decisionModal={null} />
    </div>
  );
}
