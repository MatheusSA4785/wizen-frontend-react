/** Export default: `HomePanel`, principal contrato consumível deste módulo. */
/**
 * Coordena autenticação do painel, permissões por ação, navegação entre seções, listagem de atendimentos e composição dos widgets funcionais.
 *
 * @remarks
 * Contratos principais: `HomePanel`. Integrações de biblioteca: `react`, `react-router-dom`. Efeitos observáveis: navegação de rota.
 */
import { Button } from "../../design-system";
import { useCallback, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import CookieBanner from "../../components/privacy/CookieBanner";
import {
  NAV_ITEMS,
  NAV_PERMISSION_NAMES,
  navVisivel,
} from "./constants/homePanel.constants";
import { useAtendimentoDetalhe } from "./hooks/useAtendimentoDetalhe";
import { useAtendimentos } from "./hooks/useAtendimentos";
import { usePainelAuth } from "./hooks/usePainelAuth";
import { usePanelEntryRefresh } from "./hooks/usePanelEntryRefresh";
import { PermissionProvider } from "./permissions/PermissionProvider";
import { usePermissions } from "./permissions/usePermissions";
import { PERMISSOES } from "./permissions/permission.types";
import { fazerLogout } from "./services/atendimento.service";
import type {
  Atendimento,
  PerfilSessao,
  SecaoPainel,
} from "./types/homePanel.types";
import { atendimentoPrincipal, filtrarBusca } from "./utils/homePanel.utils";
import AccountPanel from "./widgets/AccountPanel";
import AtendimentoTable from "./widgets/AtendimentoTable";
import ClientOverview from "./widgets/ClientOverview";
import GarantiasPanel from "./widgets/GarantiasPanel";
import LoadingPanel from "./widgets/LoadingPanel";
import NewAtendimentoPanel from "./widgets/NewAtendimentoPanel";
import PageHeader from "./widgets/PageHeader";
import PanelTabs from "./widgets/PanelTabs";
import PeopleManagementPanel from "./widgets/PeopleManagementPanel";
import ReportsPanel from "./widgets/ReportsPanel";
import RulesPanel from "./widgets/RulesPanel";
import Sidebar from "./widgets/Sidebar";
import SummaryPanel from "./widgets/SummaryPanel";
import TicketPanel from "./widgets/TicketPanel";
import Topbar from "./widgets/Topbar";
import styles from "./homePanel.module.css";
import widgetStyles from "./widgets/shared.module.css";

/**
 * O painel não escolhe recursos por cargo. A sessão fornece somente identidade;
 * todas as áreas e ações são liberadas após consulta pontual ao backend.
 */
export default function HomePanel() {
  const { checking, perfil } = usePainelAuth();
  if (checking || !perfil) return <LoadingPanel />;

  // A chave força descarte do cache de permissões quando a identidade mudar.
  const permissionSessionKey = `${perfil.id}:${perfil.email}:${perfil.accountStatus ?? ""}`;
  return (
    <PermissionProvider key={permissionSessionKey}>
      <HomePanelAutorizado perfil={perfil} />
    </PermissionProvider>
  );
}

function HomePanelAutorizado({ perfil }: { perfil: PerfilSessao }) {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const permissions = usePermissions(NAV_PERMISSION_NAMES);
  const [busca, setBusca] = useState("");
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const canOwnView = permissions.can(PERMISSOES.VIEW_OWN_ATENDIMENTO);
  const canGlobalView = permissions.can(PERMISSOES.VIEW_GLOBAL_ATENDIMENTOS);
  const canReadAtendimentos = canOwnView || canGlobalView;

  const {
    dados,
    resumo,
    filtro,
    loading,
    erro,
    alterarFiltro,
    atualizar,
    anterior,
    proxima,
  } = useAtendimentos({
    enabled: permissions.ready && canReadAtendimentos,
    allowGravidadeFilter: canGlobalView,
  });

  const items = useMemo(
    () => NAV_ITEMS.filter((item) => navVisivel(item, permissions.can)),
    [permissions.can],
  );
  const allowed = useMemo(() => items.map((item) => item.secao), [items]);
  const requested = params.get("secao") as SecaoPainel | null;
  const fallbackSection: SecaoPainel = allowed.includes("visao")
    ? "visao"
    : "conta";
  const secao: SecaoPainel =
    requested && allowed.includes(requested) ? requested : fallbackSection;

  const principal = useMemo(
    () => atendimentoPrincipal(dados.content),
    [dados.content],
  );
  const detailPrincipal = useAtendimentoDetalhe(
    permissions.ready && canOwnView && !canGlobalView
      ? (principal?.id ?? null)
      : null,
  );
  const recarregarPrincipal = detailPrincipal.recarregar;
  const visiveis = useMemo(
    () => filtrarBusca(dados.content, busca),
    [dados.content, busca],
  );
  const encerrados = useMemo(
    () =>
      visiveis.filter((atendimento) =>
        [
          "CONCLUIDO",
          "EXPIRADO",
          "CANCELADO",
          "ENCERRADO_INVIABILIDADE_TECNICA_REPARO",
        ].includes(atendimento.estado),
      ),
    [visiveis],
  );

  const mudarSecao = useCallback(
    (next: SecaoPainel) => {
      if (!allowed.includes(next)) return;
      setParams(next === fallbackSection ? {} : { secao: next }, {
        replace: true,
      });
      setMenu(false);
      setSelected(null);
    },
    [allowed, fallbackSection, setParams],
  );
  const recarregar = useCallback(() => {
    atualizar();
    recarregarPrincipal();
  }, [atualizar, recarregarPrincipal]);
  usePanelEntryRefresh({
    enabled: permissions.ready && canReadAtendimentos,
    section: secao,
    onRefresh: recarregar,
  });
  const sair = useCallback(async () => {
    try {
      await fazerLogout();
    } finally {
      navigate("/auth", { replace: true });
    }
  }, [navigate]);

  if (!permissions.ready) return <LoadingPanel />;

  const clientMode = canOwnView && !canGlobalView;
  const showOwner = perfil.cargo === "ADMIN";
  const tabela = (
    <AtendimentoTable
      atendimentos={visiveis}
      pagina={dados}
      loading={loading}
      selecionado={selected}
      clientMode={clientMode}
      showOwner={showOwner}
      onSelecionar={(atendimento: Atendimento) => setSelected(atendimento.id)}
      onAnterior={anterior}
      onProxima={proxima}
    />
  );

  return (
    <div className={styles.dashboard}>
      {menu && (
        <Button
          className={styles.mobileBackdrop}
          type="button"
          onClick={() => setMenu(false)}
          aria-label="Fechar menu"
        />
      )}
      <Sidebar
        perfil={perfil}
        items={items}
        secao={secao}
        aberto={menu}
        onChange={mudarSecao}
      />
      <main className={styles.main}>
        <Topbar
          perfil={perfil}
          busca={busca}
          showSearch={
            ["visao", "fila", "historico"].includes(secao) &&
            canReadAtendimentos
          }
          onBusca={setBusca}
          onMenu={() => setMenu((value) => !value)}
          onAtualizar={recarregar}
          onSair={sair}
        />
        <div className={styles.content}>
          <PageHeader
            cargo={perfil.cargo}
            secao={secao}
            globalView={canGlobalView}
          />
          <PanelTabs items={items} secao={secao} onChange={mudarSecao} />

          {permissions.hasError && (
            <div className={widgetStyles.inlineNotice}>
              Algumas ações não puderam ser validadas e foram ocultadas por
              segurança.
              <Button type="button" onClick={() => void permissions.retry()}>
                Verificar novamente
              </Button>
            </div>
          )}
          {erro && (
            <div className={widgetStyles.errorBox}>
              {erro}
              <Button type="button" onClick={atualizar}>
                Tentar novamente
              </Button>
            </div>
          )}

          {secao === "visao" && canGlobalView && (
            <>
              <SummaryPanel
                resumo={resumo}
                filtro={filtro}
                onFiltro={alterarFiltro}
              />
              {tabela}
            </>
          )}
          {secao === "visao" && clientMode && (
            <ClientOverview
              perfil={perfil}
              atual={detailPrincipal.atendimento ?? principal}
              fila={detailPrincipal.fila}
              onDetalhe={(atendimento) => setSelected(atendimento.id)}
              onNovo={() => mudarSecao("novo-atendimento")}
            />
          )}
          {secao === "fila" && canReadAtendimentos && tabela}
          {secao === "historico" && canGlobalView && (
            <>
              <div className={widgetStyles.inlineNotice}>
                Mostrando os atendimentos encerrados presentes nas páginas
                consultadas. Use a busca para localizar um protocolo específico.
              </div>
              <AtendimentoTable
                atendimentos={encerrados}
                pagina={dados}
                loading={loading}
                selecionado={selected}
                clientMode={false}
                showOwner={showOwner}
                onSelecionar={(atendimento) => setSelected(atendimento.id)}
                onAnterior={anterior}
                onProxima={proxima}
              />
            </>
          )}
          {secao === "novo-atendimento" &&
            permissions.can(PERMISSOES.CREATE_ATENDIMENTO) && (
              <NewAtendimentoPanel
                perfil={perfil}
                onBack={() => mudarSecao(fallbackSection)}
                onDone={(id) => {
                  atualizar();
                  mudarSecao(fallbackSection);
                  setSelected(id);
                }}
              />
            )}
          {secao === "garantias" &&
            permissions.can(PERMISSOES.VIEW_WARRANTY) && (
              <GarantiasPanel
                currentUserId={perfil.id}
                atendimentos={dados.content}
                showOwner={showOwner}
                onOpenTicket={setSelected}
              />
            )}
          {secao === "sinistros" &&
            permissions.can(PERMISSOES.ANALYZE_WARRANTY_CLAIM) && (
              <GarantiasPanel
                currentUserId={perfil.id}
                atendimentos={dados.content}
                showOwner={showOwner}
                sinistros
                onOpenTicket={setSelected}
              />
            )}
          {secao === "usuarios" && permissions.can(PERMISSOES.MANAGE_USERS) && (
            <PeopleManagementPanel modo="usuarios" />
          )}
          {secao === "tecnicos" &&
            permissions.can(PERMISSOES.MANAGE_TECHNICIANS) && (
              <PeopleManagementPanel modo="tecnicos" />
            )}
          {secao === "relatorios" && permissions.can(PERMISSOES.VIEW_AUDIT) && (
            <ReportsPanel resumo={resumo} />
          )}
          {secao === "configuracoes" &&
            permissions.can(PERMISSOES.MANAGE_USERS) && <RulesPanel />}
          {secao === "conta" && <AccountPanel perfil={perfil} />}
        </div>
      </main>

      {selected !== null && (
        <TicketPanel
          id={selected}
          perfil={perfil}
          onClose={() => setSelected(null)}
          onUpdated={recarregar}
        />
      )}
      <CookieBanner />
    </div>
  );
}
