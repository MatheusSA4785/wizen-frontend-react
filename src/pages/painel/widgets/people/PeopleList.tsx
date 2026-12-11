/**
 * Implementa o componente de painel PeopleList, responsável pela interface e interação do domínio People List.
 *
 * @remarks
 * Contratos principais: `PeopleList`.
 */
import { Button } from "../../../../design-system";
import type { AdminUserListItem } from "../../types/homePanel.types";
import { cargoLabel } from "../../utils/homePanel.utils";
import styles from "../peopleManagement.module.css";
import sharedStyles from "../shared.module.css";

import { accountLabel } from "./peopleLabels";
type Props = {
  items: AdminUserListItem[];
  selectedId: number | null;
  loading: boolean;
  hasNext: boolean;
  nextCursor: string | null;
  onSelect: (id: number) => void;
  onLoadMore: (cursor: string) => void;
};

export function PeopleList({
  items,
  selectedId,
  loading,
  hasNext,
  nextCursor,
  onSelect,
  onLoadMore,
}: Props) {
  return (
    <div className={styles.managementList}>
      {items.map((item) => (
        <button
          type="button"
          key={item.id}
          className={
            selectedId === item.id
              ? styles.managementRowActive
              : styles.managementRow
          }
          onClick={() => onSelect(item.id)}
          aria-pressed={selectedId === item.id}
        >
          <span className={styles.managementAvatar} aria-hidden="true">
            {item.nomeCompleto.slice(0, 1).toUpperCase()}
          </span>
          <span className={styles.managementIdentity}>
            <strong title={item.nomeCompleto}>{item.nomeCompleto}</strong>
            <small title={item.email}>{item.email}</small>
          </span>
          <span className={styles.managementMeta}>
            <small>{cargoLabel(item.cargo)}</small>
            <em>{accountLabel(item.accountStatus)}</em>
          </span>
        </button>
      ))}
      {items.length === 0 && !loading ? (
        <div
          className={`${sharedStyles.emptyState} ${styles.managementFullRow}`}
        >
          Nenhuma conta encontrada com esses filtros.
        </div>
      ) : null}
      {loading ? (
        <div
          className={`${sharedStyles.loadingLine} ${styles.managementFullRow}`}
        >
          Carregando…
        </div>
      ) : null}
      {hasNext && nextCursor ? (
        <Button
          className={styles.managementFullRow}
          variant="secondary"
          disabled={loading}
          onClick={() => onLoadMore(nextCursor)}
        >
          Carregar mais
        </Button>
      ) : null}
    </div>
  );
}
