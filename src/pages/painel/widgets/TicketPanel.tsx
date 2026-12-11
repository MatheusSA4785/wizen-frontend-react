/** Export default: `TicketPanel`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel TicketPanel, responsável pela interface e interação do domínio Ticket Panel.
 *
 * @remarks
 * Contratos principais: `TicketPanel`. Integrações de biblioteca: `react`.
 */
import { useCallback, useState } from "react";
import { Button, Drawer, Notice } from "../../../design-system";
import { isConflict } from "../../../services/apiClient";
import { usePermissions } from "../permissions/usePermissions";
import { PERMISSOES } from "../permissions/permission.types";
import { useAtendimentoDetalhe } from "../hooks/useAtendimentoDetalhe";
import { useContextualActions } from "../hooks/useContextualActions";
import {
  alterarEstado,
  alterarGravidade,
} from "../services/atendimento.service";
import { getAtendimentoActions } from "../services/action-availability.service";
import type {
  Atendimento,
  EstadoAtendimento,
  PerfilSessao,
} from "../types/homePanel.types";
import { protocolo } from "../utils/homePanel.utils";
import AttachmentsPanel from "./AttachmentsPanel";
import FinancialCard from "./FinancialCard";
import GuaranteeCard from "./GuaranteeCard";
import TechnicalFlowCards from "./TechnicalFlowCards";
import { TicketControls } from "./ticket/TicketControls";
import { TicketOverview } from "./ticket/TicketOverview";
import { TicketTimeline } from "./ticket/TicketTimeline";
import styles from "./ticket/TicketShell.module.css";

type Props = {
  id: number;
  perfil: PerfilSessao;
  onClose: () => void;
  onUpdated: () => void;
};

export default function TicketPanel({ id, perfil, onClose, onUpdated }: Props) {
  const { can } = usePermissions([
    PERMISSOES.VIEW_GLOBAL_ATENDIMENTOS,
    PERMISSOES.CLASSIFY_GRAVIDADE,
    PERMISSOES.RECLASSIFY_GRAVIDADE,
    PERMISSOES.UPDATE_ATENDIMENTO_STATUS,
    PERMISSOES.OVERRIDE_ATENDIMENTO_STATUS,
  ]);
  const {
    atendimento,
    fila,
    historico,
    loading,
    erro,
    recarregar,
    aplicarAtendimento,
  } = useAtendimentoDetalhe(id);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const loadAtendimentoActions = useCallback(
    () => getAtendimentoActions(id),
    [id],
  );
  const { actions: atendimentoActions, reload: reloadAtendimentoActions } =
    useContextualActions(loadAtendimentoActions, Boolean(atendimento));

  const refreshContext = useCallback(() => {
    recarregar();
    reloadAtendimentoActions();
    onUpdated();
  }, [onUpdated, recarregar, reloadAtendimentoActions]);

  async function execute(fn: () => Promise<Atendimento>) {
    if (saving) return;
    setSaving(true);
    setActionError(null);
    try {
      const updated = await fn();
      aplicarAtendimento(updated);
      refreshContext();
    } catch (cause) {
      if (isConflict(cause)) {
        setActionError(
          cause instanceof Error
            ? `O contexto do atendimento mudou. Os dados foram atualizados antes de uma nova tentativa. ${cause.message}`
            : "O contexto do atendimento mudou. Revise o estado atual antes de continuar.",
        );
        recarregar();
        reloadAtendimentoActions();
      } else {
        setActionError(
          cause instanceof Error
            ? cause.message
            : "Não foi possível concluir a ação.",
        );
      }
    } finally {
      setSaving(false);
    }
  }

  function move(state: EstadoAtendimento) {
    void execute(() => alterarEstado(id, state));
  }

  const isOwner = atendimento?.idUsuario === perfil.id;
  const canGlobalView = can(PERMISSOES.VIEW_GLOBAL_ATENDIMENTOS);
  const showOwner = perfil.cargo === "ADMIN";

  return (
    <Drawer
      open
      onClose={onClose}
      title={`Detalhes do atendimento ${protocolo(id)}`}
      description="Contexto, histórico e ações disponíveis permanecem no mesmo painel para preservar sua posição na lista."
      closeOnEscape={!saving}
    >
      {loading && !atendimento ? (
        <div className={styles.drawerSkeleton} aria-label="Carregando detalhes">
          <span />
          <span />
          <span />
          <span />
        </div>
      ) : erro && !atendimento ? (
        <div className={styles.drawerMessage}>
          <Notice tone="danger">{erro}</Notice>
          <Button type="button" variant="primary" onClick={recarregar}>
            Tentar novamente
          </Button>
        </div>
      ) : atendimento ? (
        <div className={styles.drawerBody}>
          {erro ? <Notice tone="warning">{erro}</Notice> : null}
          {actionError ? <Notice tone="warning">{actionError}</Notice> : null}

          <TicketOverview
            atendimento={atendimento}
            fila={fila}
            historico={historico}
            canGlobalView={canGlobalView}
            showOwner={showOwner}
          />

          <AttachmentsPanel
            atendimentoId={atendimento.id}
            isOwner={Boolean(isOwner)}
            showOwner={showOwner}
          />

          <TechnicalFlowCards
            id={id}
            estado={atendimento.estado}
            isOwner={Boolean(isOwner)}
            showOwner={showOwner}
            onUpdated={refreshContext}
          />

          <FinancialCard
            atendimentoId={id}
            estado={atendimento.estado}
            isOwner={Boolean(isOwner)}
            showOwner={showOwner}
            atendimentoActions={atendimentoActions}
            reloadAtendimentoActions={reloadAtendimentoActions}
            onUpdated={refreshContext}
          />

          <GuaranteeCard
            id={id}
            isOwner={Boolean(isOwner)}
            showOwner={showOwner}
            atendimentoActions={atendimentoActions}
            reloadAtendimentoActions={reloadAtendimentoActions}
            onUpdated={refreshContext}
          />

          <TicketControls
            atendimento={atendimento}
            saving={saving}
            canClassify={can(PERMISSOES.CLASSIFY_GRAVIDADE)}
            canReclassify={can(PERMISSOES.RECLASSIFY_GRAVIDADE)}
            canUpdateStatus={can(PERMISSOES.UPDATE_ATENDIMENTO_STATUS)}
            canOverrideStatus={can(PERMISSOES.OVERRIDE_ATENDIMENTO_STATUS)}
            onClassify={(level) =>
              void execute(() => alterarGravidade(id, level))
            }
            onMove={move}
          />

          <TicketTimeline historico={historico} showOwner={showOwner} />
        </div>
      ) : (
        <div className={styles.drawerMessage}>Atendimento não encontrado.</div>
      )}
    </Drawer>
  );
}
