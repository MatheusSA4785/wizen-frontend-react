/**
 * Implementa o componente de painel TicketOverview, responsável pela interface e interação do domínio Ticket Overview.
 *
 * @remarks
 * Contratos principais: `TicketOverview`.
 */
import { Heading } from "../../../../design-system";
import PhysicalLocationNotice from "../../../../components/physical/PhysicalLocationNotice";
import type {
  Atendimento,
  FilaAtendimento,
  HistoricoEvento,
} from "../../types/homePanel.types";
import {
  cpfFormatado,
  dataHora,
  gravidadeEhClassificada,
  gravidadeLabel,
  nivelGravidade,
  statusDescricao,
  statusLabel,
} from "../../utils/homePanel.utils";
import AtendimentoStages from "../AtendimentoStages";
import OwnerIdentity from "../OwnerIdentity";
import styles from "./TicketOverview.module.css";
import sharedStyles from "../shared.module.css";

function locationContext(estado: Atendimento["estado"]) {
  if (estado === "AGUARDANDO_ENTREGA") return "entrega" as const;
  if (estado === "AGUARDANDO_RETIRADA_ENTREGA" || estado === "DEVOLVIDO")
    return "devolucao" as const;
  if (
    estado === "EM_DIAGNOSTICO" ||
    estado === "EM_MANUTENCAO" ||
    estado === "RECEBIDO"
  )
    return "manutencao" as const;
  return "atendimento" as const;
}

export function TicketOverview({
  atendimento,
  fila,
  historico,
  canGlobalView,
  showOwner,
}: {
  atendimento: Atendimento;
  fila: FilaAtendimento | null;
  historico: HistoricoEvento[];
  canGlobalView: boolean;
  showOwner: boolean;
}) {
  return (
    <>
      <section className={styles.detailHero}>
        <div>
          <span
            className={`${sharedStyles.statusBadge} ${styles.detailHeroStatusBadge}`}
            data-status={atendimento.estado}
          >
            {statusLabel(atendimento.estado)}
          </span>
          <Heading level={2}>
            {atendimento.tipoAparelho} · {atendimento.tituloProblema}
          </Heading>
          <p>{statusDescricao(atendimento.estado)}</p>
        </div>
        {gravidadeEhClassificada(atendimento) ? (
          <span
            className={sharedStyles.gravityBadge}
            data-g={nivelGravidade(atendimento.gravidade)}
          >
            {gravidadeLabel(atendimento.gravidade)}
          </span>
        ) : (
          <span className={sharedStyles.pendingBadge}>A classificar</span>
        )}
      </section>

      <AtendimentoStages
        estado={atendimento.estado}
        historico={historico}
        compacto
      />

      <OwnerIdentity
        owner={atendimento.proprietario}
        visible={showOwner}
        label="Proprietário do atendimento"
      />

      <section className={sharedStyles.detailGrid}>
        <div>
          <span>Cliente</span>
          <strong>{atendimento.nomeCompleto}</strong>
          <small>
            {canGlobalView && atendimento.cpf
              ? `CPF ${cpfFormatado(atendimento.cpf)}`
              : "Titular do protocolo"}
          </small>
        </div>
        <div>
          <span>Equipamento</span>
          <strong>{atendimento.tipoAparelho}</strong>
          <small>{atendimento.numeroDeSerie || "Sem número de série"}</small>
        </div>
        <div>
          <span>Abertura</span>
          <strong>{dataHora(atendimento.createdAt)}</strong>
          <small>Atualizado {dataHora(atendimento.modifiedAt)}</small>
        </div>
        <div>
          <span>Fila</span>
          <strong>
            {fila?.posicao ? `${fila.posicao}º lugar` : "Não aplicável"}
          </strong>
          <small>
            {fila?.aFrente !== null && fila?.aFrente !== undefined
              ? `${fila.aFrente} à frente`
              : fila?.mensagem || "Sem posição disponível"}
          </small>
        </div>
      </section>

      <PhysicalLocationNotice
        context={locationContext(atendimento.estado)}
        compact
      />

      <section className={styles.problemBox}>
        <span>Descrição do problema</span>
        <p>{atendimento.descricaoProblema}</p>
      </section>

      {atendimento.prazoLimite ? (
        <section className={styles.deadlineStrip}>
          <div>
            <span>Início do prazo</span>
            <strong>{dataHora(atendimento.prazoInicio)}</strong>
          </div>
          <div>
            <span>Data limite</span>
            <strong>{dataHora(atendimento.prazoLimite)}</strong>
          </div>
          <div>
            <span>Recebimento</span>
            <strong>{dataHora(atendimento.dataRecebimento)}</strong>
          </div>
        </section>
      ) : null}
    </>
  );
}
