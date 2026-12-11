/** Export default: `ClientOverview`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel ClientOverview, responsável pela interface e interação do domínio Client Overview.
 *
 * @remarks
 * Contratos principais: `ClientOverview`.
 */
import { Button, Heading } from "../../../design-system";
import PhysicalLocationNotice from "../../../components/physical/PhysicalLocationNotice";
import { PERMISSOES } from "../permissions/permission.types";
import { usePermissions } from "../permissions/usePermissions";
import type {
  Atendimento,
  FilaAtendimento,
  PerfilSessao,
} from "../types/homePanel.types";
import {
  dataHora,
  gravidadeEhClassificada,
  gravidadeLabel,
  nivelGravidade,
  protocolo,
  statusDescricao,
  statusLabel,
} from "../utils/homePanel.utils";
import AtendimentoStages from "./AtendimentoStages";
import styles from "./ClientOverview.module.css";
import sharedStyles from "./shared.module.css";

type Props = {
  perfil: PerfilSessao;
  atual: Atendimento | null;
  fila: FilaAtendimento | null;
  onDetalhe: (a: Atendimento) => void;
  onNovo: () => void;
};

export default function ClientOverview({
  perfil,
  atual,
  fila,
  onDetalhe,
  onNovo,
}: Props) {
  const { can } = usePermissions([PERMISSOES.CREATE_ATENDIMENTO]);
  const canCreate = can(PERMISSOES.CREATE_ATENDIMENTO);

  return (
    <div className={styles.clientOverview}>
      <section className={styles.clientWelcome}>
        <div>
          <span className={sharedStyles.eyebrow}>
            Olá, {perfil.nomeCompleto.split(" ")[0]}
          </span>
          <Heading level={2}>Acompanhe o que está acontecendo agora</Heading>
          <p>
            Seu painel mostra somente protocolos autorizados da sua conta, sem
            métricas ou dados de outros clientes.
          </p>
        </div>
        {canCreate && (
          <Button type="button" onClick={onNovo}>
            + Novo atendimento
          </Button>
        )}
      </section>
      {!atual ? (
        <section className={styles.noTicket}>
          <strong>Nenhum atendimento encontrado</strong>
          <p>
            {canCreate
              ? "Abra um novo atendimento para gerar seu primeiro protocolo."
              : "Nenhum protocolo está disponível para esta conta."}
          </p>
          {canCreate && (
            <Button type="button" onClick={onNovo}>
              Novo atendimento
            </Button>
          )}
        </section>
      ) : (
        <div className={styles.clientGrid}>
          <article className={styles.currentTicket}>
            <header>
              <div>
                <span>Atendimento em destaque</span>
                <strong>{protocolo(atual.id)}</strong>
              </div>
              {gravidadeEhClassificada(atual) ? (
                <span
                  className={sharedStyles.gravityBadge}
                  data-g={nivelGravidade(atual.gravidade)}
                >
                  {gravidadeLabel(atual.gravidade)}
                </span>
              ) : (
                <span className={sharedStyles.pendingBadge}>A classificar</span>
              )}
            </header>
            <Heading level={3}>
              {atual.tipoAparelho} · {atual.tituloProblema}
            </Heading>
            <div className={styles.ticketStats}>
              <div>
                <span>Status</span>
                <strong>{statusLabel(atual.estado)}</strong>
              </div>
              <div>
                <span>Abertura</span>
                <strong>{dataHora(atual.createdAt)}</strong>
              </div>
              <div>
                <span>Atualização</span>
                <strong>{dataHora(atual.modifiedAt)}</strong>
              </div>
            </div>
            <AtendimentoStages estado={atual.estado} compacto />
            <p>{statusDescricao(atual.estado)}</p>
            <Button type="button" onClick={() => onDetalhe(atual)}>
              Ver protocolo completo
            </Button>
          </article>
          <div className={styles.clientLocation}>
            <PhysicalLocationNotice
              context={
                atual.estado === "AGUARDANDO_ENTREGA"
                  ? "entrega"
                  : atual.estado === "AGUARDANDO_RETIRADA_ENTREGA" ||
                      atual.estado === "DEVOLVIDO"
                    ? "devolucao"
                    : "atendimento"
              }
            />
          </div>
          <aside className={styles.queueCard}>
            <span className={sharedStyles.eyebrow}>Fila online</span>
            <strong>{fila?.posicao ? `${fila.posicao}º` : "—"}</strong>
            <b>
              {fila?.aFrente !== null && fila?.aFrente !== undefined
                ? `${fila.aFrente} chamado(s) à frente`
                : "Posição ainda não aplicável"}
            </b>
            <p>
              {fila?.mensagem ||
                "A posição aparece quando o protocolo estiver aguardando atendimento. A fila é dinâmica."}
            </p>
          </aside>
          {atual.estado === "AGUARDANDO_ENTREGA" && (
            <aside className={styles.deadlineCard}>
              <span>Prazo de entrega</span>
              <strong>{dataHora(atual.prazoLimite)}</strong>
              <p>Prazo iniciado em {dataHora(atual.prazoInicio)}.</p>
            </aside>
          )}
        </div>
      )}
    </div>
  );
}
