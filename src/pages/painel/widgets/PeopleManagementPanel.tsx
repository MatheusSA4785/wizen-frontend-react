/** Export default: `PeopleManagementPanel`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel PeopleManagementPanel, responsável pela
 * orquestração de listagem, detalhe e ações administrativas de pessoas e técnicos.
 *
 * @remarks
 * Contratos principais: `PeopleManagementPanel`. Integrações de biblioteca: `react`.
 */
import { useCallback, useEffect, useState } from "react";
import { Heading, Notice } from "../../../design-system";
import { usePermissions } from "../permissions/usePermissions";
import { PERMISSOES } from "../permissions/permission.types";
import {
  alterarCargo,
  atualizarTecnico,
  atualizarUsuario,
  criarTecnicoAdmin,
  definirContaAtiva,
  definirTecnicoAtivo,
  encerrarSessoesTecnico,
  encerrarSessoesUsuario,
  listarAuditoriaUsuario,
  listarSessoesUsuario,
  listarTecnicos,
  listarUsuarios,
  obterTecnico,
  obterUsuario,
  promoverParaTecnico,
  redefinirCredenciaisUsuario,
  regenerarCredencialTecnico,
  revogarCredencialTecnico,
} from "../services/admin.service";
import type {
  AccountStatus,
  AdminAuditEvent,
  AdminSession,
  AdminUserDetail,
  AdminUserListItem,
  Cargo,
  CredencialTecnico,
} from "../types/homePanel.types";
import {
  buildPromoteAction,
  buildRegenerateCredentialAction,
  buildResetCredentialsAction,
  buildRevokeCredentialAction,
  buildRevokeSessionsAction,
  buildToggleAccountAction,
  type PendingPersonAction,
} from "./people/peopleActionBuilders";
import { PeopleDetail } from "./people/PeopleDetail";
import { PeopleFilters } from "./people/PeopleFilters";
import { PeopleList } from "./people/PeopleList";
import { PeoplePanelModals } from "./people/PeoplePanelModals";
import { TechnicianHeaderCard } from "./people/TechnicianHeaderCard";
import styles from "./peopleManagement.module.css";
import sharedStyles from "./shared.module.css";

type Props = { modo: "usuarios" | "tecnicos" };

const EMPTY_PAGE = { items: [], hasNext: false, nextCursor: null, size: 0 };

function errorMessage(cause: unknown, fallback: string): string {
  return cause instanceof Error ? cause.message : fallback;
}

export default function PeopleManagementPanel({ modo }: Props) {
  const technicians = modo === "tecnicos";
  const { can, ready } = usePermissions([
    PERMISSOES.MANAGE_USERS,
    PERMISSOES.MANAGE_TECHNICIANS,
    PERMISSOES.CHANGE_USER_ROLE,
    PERMISSOES.RESET_CREDENTIALS,
    PERMISSOES.REVOKE_SESSIONS,
    PERMISSOES.VIEW_AUDIT,
  ]);

  const canManageUsers = can(PERMISSOES.MANAGE_USERS);
  const canManageTechnicians = can(PERMISSOES.MANAGE_TECHNICIANS);
  const canManage = technicians ? canManageTechnicians : canManageUsers;
  const canChangeRole = can(PERMISSOES.CHANGE_USER_ROLE);
  const canResetCredentials = can(PERMISSOES.RESET_CREDENTIALS);
  const canRevokeSessions = can(PERMISSOES.REVOKE_SESSIONS);
  const canViewAudit = can(PERMISSOES.VIEW_AUDIT);

  const [items, setItems] = useState<AdminUserListItem[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasNext, setHasNext] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<AccountStatus | "">("");
  const [cargo, setCargo] = useState<Cargo | "">("");
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [detail, setDetail] = useState<AdminUserDetail | null>(null);
  const [sessions, setSessions] = useState<AdminSession[]>([]);
  const [audit, setAudit] = useState<AdminAuditEvent[]>([]);
  const [credential, setCredential] = useState<CredencialTecnico | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [pendingAction, setPendingAction] =
    useState<PendingPersonAction | null>(null);

  const load = useCallback(
    async (append: boolean, cursor: string | null = null) => {
      if (!ready || !canManage) return;
      setLoading(true);
      setError(null);
      try {
        const page = technicians
          ? await listarTecnicos({ status: status || null, search, cursor, size: 20 })
          : await listarUsuarios({ cargo: cargo || null, status: status || null, search, cursor, size: 20 });
        setItems((current) => (append ? [...current, ...page.items] : page.items));
        setHasNext(page.hasNext);
        setNextCursor(page.nextCursor);
      } catch (cause) {
        setError(errorMessage(cause, "Não foi possível carregar as contas."));
      } finally {
        setLoading(false);
      }
    },
    [canManage, cargo, ready, search, status, technicians],
  );

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      setSelectedId(null);
      setDetail(null);
      setCredential(null);
      setCreateOpen(false);
      setEditOpen(false);
      setRoleOpen(false);
      setPendingAction(null);
      void load(false, null);
    });
    return () => {
      active = false;
    };
  }, [load, modo]);

  const loadDetail = useCallback(
    async (id: number) => {
      setSelectedId(id);
      setDetail(null);
      setSessions([]);
      setAudit([]);
      setMessage(null);
      setError(null);
      try {
        const value = technicians ? await obterTecnico(id) : await obterUsuario(id);
        setDetail(value);
        if (!technicians) {
          const [sessionResult, auditResult] = await Promise.allSettled([
            canManageUsers ? listarSessoesUsuario(id, null, false) : Promise.resolve(EMPTY_PAGE),
            canViewAudit ? listarAuditoriaUsuario(id) : Promise.resolve(EMPTY_PAGE),
          ]);
          if (sessionResult.status === "fulfilled") setSessions(sessionResult.value.items);
          if (auditResult.status === "fulfilled") setAudit(auditResult.value.items);
        }
      } catch (cause) {
        setError(errorMessage(cause, "Não foi possível abrir os detalhes."));
      }
    },
    [canManageUsers, canViewAudit, technicians],
  );

  async function run(
    action: () => Promise<unknown>,
    success: string,
    refresh = true,
  ): Promise<boolean> {
    if (busy) return false;
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      await action();
      setMessage(success);
      if (refresh) {
        await load(false, null);
        if (selectedId) await loadDetail(selectedId);
      }
      return true;
    } catch (cause) {
      setError(errorMessage(cause, "Não foi possível concluir a ação."));
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function runCredentialAction(
    action: () => Promise<CredencialTecnico>,
    success: string,
    fallbackError: string,
    after: () => Promise<void>,
  ): Promise<boolean> {
    if (busy) return false;
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      setCredential(await action());
      setMessage(success);
      await after();
      return true;
    } catch (cause) {
      setError(errorMessage(cause, fallbackError));
      return false;
    } finally {
      setBusy(false);
    }
  }

  if (!ready || !canManage) return null;

  return (
    <div className={sharedStyles.moduleStack}>
      {technicians && canManageTechnicians ? (
        <TechnicianHeaderCard
          temporaryPassword={credential?.temporaryPassword}
          onOpenCreate={() => setCreateOpen(true)}
        />
      ) : null}

      <section className={sharedStyles.modulePanel}>
        <span className={sharedStyles.eyebrow}>
          {technicians ? "Equipe" : "Pessoas"}
        </span>
        <Heading level={2}>
          {technicians ? "Técnicos cadastrados" : "Contas cadastradas"}
        </Heading>
        <PeopleFilters
          technicians={technicians}
          searchInput={searchInput}
          status={status}
          cargo={cargo}
          loading={loading}
          onSearchInputChange={setSearchInput}
          onStatusChange={setStatus}
          onCargoChange={setCargo}
          onApply={() => setSearch(searchInput.trim())}
        />

        {message ? <Notice tone="success">{message}</Notice> : null}
        {error ? <Notice tone="danger">{error}</Notice> : null}

        <div className={styles.managementGrid}>
          <PeopleList
            items={items}
            selectedId={selectedId}
            loading={loading}
            hasNext={hasNext}
            nextCursor={nextCursor}
            onSelect={(id) => void loadDetail(id)}
            onLoadMore={(cursor) => void load(true, cursor)}
          />
          <PeopleDetail
            selectedId={selectedId}
            detail={detail}
            technicians={technicians}
            sessions={sessions}
            audit={audit}
            canManage={canManage}
            canChangeRole={canChangeRole}
            canManageTechnicians={canManageTechnicians}
            canResetCredentials={canResetCredentials}
            canRevokeSessions={canRevokeSessions}
            canViewAudit={canViewAudit}
            onEdit={() => setEditOpen(true)}
            onChangeRole={() => setRoleOpen(true)}
            onPromote={(person) =>
              setPendingAction(
                buildPromoteAction(person, () =>
                  run(() => promoverParaTecnico(person.id), "Conta promovida para a equipe técnica."),
                ),
              )
            }
            onRevokeSessions={(person) =>
              setPendingAction(
                buildRevokeSessionsAction(person, () =>
                  run(
                    () => (technicians ? encerrarSessoesTecnico(person.id) : encerrarSessoesUsuario(person.id)),
                    "Os acessos atuais foram encerrados.",
                  ),
                ),
              )
            }
            onRegenerateCredential={(person) =>
              setPendingAction(
                buildRegenerateCredentialAction(person, () =>
                  runCredentialAction(
                    () => regenerarCredencialTecnico(person.id),
                    "Nova senha temporária gerada. Copie antes de sair desta tela.",
                    "Não foi possível gerar uma nova senha.",
                    () => loadDetail(person.id),
                  ),
                ),
              )
            }
            onRevokeCredential={(person) =>
              setPendingAction(
                buildRevokeCredentialAction(person, () =>
                  run(() => revogarCredencialTecnico(person.id), "Acesso revogado."),
                ),
              )
            }
            onResetCredentials={(person) =>
              setPendingAction(
                buildResetCredentialsAction(person, () =>
                  run(
                    () => redefinirCredenciaisUsuario(person.id),
                    "Nova senha temporária solicitada. A pessoa deverá trocá-la no próximo acesso.",
                  ),
                ),
              )
            }
            onToggleAccount={(person) =>
              setPendingAction(
                buildToggleAccountAction(person, (enable, reason) =>
                  run(
                    () =>
                      technicians
                        ? definirTecnicoAtivo(person.id, enable, reason)
                        : definirContaAtiva(person.id, enable, reason),
                    enable ? "Conta reativada." : "Conta desativada.",
                  ),
                ),
              )
            }
          />
        </div>
      </section>

      <PeoplePanelModals
        busy={busy}
        detail={detail}
        createOpen={createOpen}
        editOpen={editOpen}
        roleOpen={roleOpen}
        pendingAction={pendingAction}
        onCloseCreate={() => setCreateOpen(false)}
        onCreateTechnician={(name, email) =>
          canManageTechnicians
            ? runCredentialAction(
                () => criarTecnicoAdmin(name, email),
                "Técnico criado. A senha temporária é mostrada uma única vez abaixo.",
                "Não foi possível criar o técnico.",
                () => load(false, null),
              )
            : Promise.resolve(false)
        }
        onCloseEdit={() => setEditOpen(false)}
        onEditPerson={(payload) =>
          detail
            ? run(
                () => (technicians ? atualizarTecnico(detail.id, payload) : atualizarUsuario(detail.id, payload)),
                "Dados atualizados com sucesso.",
              )
            : Promise.resolve(false)
        }
        onCloseRole={() => setRoleOpen(false)}
        onChangeRole={(role, reason, confirmAdmin) =>
          detail
            ? run(() => alterarCargo(detail.id, role, reason, confirmAdmin), "Perfil atualizado com sucesso.")
            : Promise.resolve(false)
        }
        onClosePending={() => setPendingAction(null)}
      />
    </div>
  );
}
