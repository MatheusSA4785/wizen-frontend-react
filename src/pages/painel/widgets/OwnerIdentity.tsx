/** Export default: `OwnerIdentity`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel OwnerIdentity, responsável pela interface e interação do domínio Owner Identity.
 *
 * @remarks
 * Contratos principais: `OwnerIdentity`.
 */
import type { ProprietarioReferencia } from "../types/homePanel.types";
import styles from "./ownerIdentity.module.css";

type Props = {
  owner?: ProprietarioReferencia | null;
  visible: boolean;
  compact?: boolean;
  label?: string;
  className?: string;
};

/**
 * Identidade canônica do titular de um recurso operacional.
 *
 * Só deve ser exibida a ADMIN. Atores operacionais (técnico, criador,
 * analisador etc.) permanecem em campos separados para não confundir
 * propriedade com responsabilidade pela ação.
 */
export default function OwnerIdentity({
  owner,
  visible,
  compact = false,
  label = "Proprietário",
  className = "",
}: Props) {
  if (!visible || !owner) return null;

  return (
    <div
      className={`${styles.ownerIdentity} ${compact ? styles.ownerIdentityCompact : ""} ${className}`.trim()}
      aria-label={`${label}: ${owner.nomeCompleto}`}
    >
      <span className={styles.ownerIdentityLabel}>{label}</span>
      <div className={styles.ownerIdentityBody}>
        <strong>{owner.nomeCompleto}</strong>
        <span>{owner.email}</span>
        <small>ID #{owner.id}</small>
      </div>
    </div>
  );
}
