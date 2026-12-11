/**
 * Implementa o componente de painel PeopleFilters, responsável pela interface e interação do domínio People Filters.
 *
 * @remarks
 * Contratos principais: `PeopleFilters`.
 */
import { Button, SearchField, SelectField } from "../../../../design-system";
import type { AccountStatus, Cargo } from "../../types/homePanel.types";
import styles from "../peopleManagement.module.css";

const STATUS: Array<{ value: AccountStatus | ""; label: string }> = [
  { value: "", label: "Todas as situações" },
  { value: "ACTIVE", label: "Ativa" },
  { value: "PENDING_PASSWORD_CHANGE", label: "Aguardando nova senha" },
  { value: "CREDENTIALS_REVOKED", label: "Acesso revogado" },
  { value: "DISABLED", label: "Desativada" },
];

type Props = {
  technicians: boolean;
  searchInput: string;
  status: AccountStatus | "";
  cargo: Cargo | "";
  loading: boolean;
  onSearchInputChange: (value: string) => void;
  onStatusChange: (value: AccountStatus | "") => void;
  onCargoChange: (value: Cargo | "") => void;
  onApply: () => void;
};

export function PeopleFilters({
  technicians,
  searchInput,
  status,
  cargo,
  loading,
  onSearchInputChange,
  onStatusChange,
  onCargoChange,
  onApply,
}: Props) {
  return (
    <div className={styles.managementFilters}>
      <SearchField
        label="Buscar"
        value={searchInput}
        placeholder="Nome ou e-mail"
        onValueChange={onSearchInputChange}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            onApply();
          }
        }}
      />
      <SelectField
        label="Situação"
        value={status}
        onValueChange={(value) => onStatusChange(value as AccountStatus | "")}
      >
        {STATUS.map((item) => (
          <option key={item.value || "all"} value={item.value}>
            {item.label}
          </option>
        ))}
      </SelectField>
      {!technicians ? (
        <SelectField
          label="Perfil"
          value={cargo}
          onValueChange={(value) => onCargoChange(value as Cargo | "")}
        >
          <option value="">Todos os perfis</option>
          <option value="USER">Cliente</option>
          <option value="CLIENTE">Cliente (novo cadastro)</option>
          <option value="TECNICO">Técnico</option>
          <option value="ADMIN">Administrador</option>
        </SelectField>
      ) : null}
      <Button
        type="button"
        variant="secondary"
        onClick={onApply}
        disabled={loading}
      >
        Aplicar busca
      </Button>
    </div>
  );
}
