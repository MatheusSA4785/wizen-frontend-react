/** Export default: `PhysicalLocationNotice`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente compartilhado PhysicalLocationNotice e o comportamento de interface associado a Physical Location Notice.
 *
 * @remarks
 * Contratos principais: `PhysicalLocationNotice`.
 */
import { getPhysicalLocation } from "../../config/physicalLocation";
import styles from "./physicalLocation.module.css";

type Context =
  | "atendimento"
  | "produto"
  | "entrega"
  | "retirada"
  | "devolucao"
  | "manutencao"
  | "garantia";

type Props = {
  context?: Context;
  compact?: boolean;
  className?: string;
};

const COPY: Record<Context, { eyebrow: string; title: string; body: string }> =
  {
    atendimento: {
      eyebrow: "Atendimento presencial",
      title: "Onde levar o equipamento",
      body: "Se o protocolo exigir avaliação, entrega ou retirada do equipamento, use somente a loja física ou estação de atendimento indicada abaixo.",
    },
    produto: {
      eyebrow: "Loja física",
      title: "Produtos e atendimento presencial",
      body: "Para ver, retirar ou tratar presencialmente de produtos e equipamentos, dirija-se ao local físico indicado abaixo.",
    },
    entrega: {
      eyebrow: "Entrega do equipamento",
      title: "Leve ou envie para o local indicado",
      body: "Quando o atendimento solicitar a entrega do equipamento, utilize este endereço físico. Não entregue o aparelho em outro ponto sem orientação da equipe.",
    },
    retirada: {
      eyebrow: "Retirada do equipamento",
      title: "Retire no local indicado",
      body: "Quando o equipamento estiver liberado para retirada, compareça à loja física ou estação indicada abaixo e leve um documento de identificação.",
    },
    devolucao: {
      eyebrow: "Devolução do equipamento",
      title: "Retirada ou envio a partir do local indicado",
      body: "Quando o serviço terminar, a equipe informará se o equipamento deve ser retirado neste local ou se será enviado conforme a forma de devolução registrada no atendimento.",
    },
    manutencao: {
      eyebrow: "Serviço presencial",
      title: "Equipamento em atendimento físico",
      body: "Diagnóstico, manutenção, recebimento e devolução de objetos físicos são vinculados ao local abaixo sempre que a presença do equipamento for necessária.",
    },
    garantia: {
      eyebrow: "Garantia e cobertura",
      title: "Atendimento físico da garantia",
      body: "Se a análise de garantia ou cobertura exigir o equipamento, leve-o à loja física ou estação de atendimento indicada abaixo.",
    },
  };

export default function PhysicalLocationNotice({
  context = "atendimento",
  compact = false,
  className = "",
}: Props) {
  const location = getPhysicalLocation();
  const copy = COPY[context];

  return (
    <aside
      className={`${styles.notice} ${compact ? styles.compact : ""} ${className}`.trim()}
      aria-label="Local físico da WIZEN"
    >
      <div className={styles.icon} aria-hidden="true">
        ⌖
      </div>
      <div className={styles.content}>
        <span className={styles.eyebrow}>{copy.eyebrow}</span>
        <strong>{copy.title}</strong>
        <p>{copy.body}</p>
        <div className={styles.locationLine}>
          <b>{location.name}</b>
          <span>{location.kind}</span>
        </div>
        {location.address ? (
          <address>
            {location.address}
            {location.city ? ` · ${location.city}` : ""}
          </address>
        ) : (
          <p className={styles.unconfigured}>
            O local presencial ainda não foi informado. Confirme o endereço com
            a equipe WIZEN antes de levar o equipamento.
          </p>
        )}
        {(location.hours || location.phone) && (
          <div className={styles.meta}>
            {location.hours && <span>Horário: {location.hours}</span>}
            {location.phone && <span>Contato: {location.phone}</span>}
          </div>
        )}
        {location.mapUrl && (
          <a
            className={styles.mapLink}
            href={location.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Abrir localização
          </a>
        )}
      </div>
    </aside>
  );
}
