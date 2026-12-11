/** Export default: `GuaranteeFilters`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel GuaranteeFilters, responsável pela interface e interação do domínio Guarantee Filters.
 *
 * @remarks
 * Contratos principais: `GuaranteeFilters`.
 */
import { Button, SearchField, SelectField } from "../../../../design-system";
import type {
  AdminUserListItem,
  PlanoGarantia,
  SinistroStatus,
} from "../../types/homePanel.types";
import styles from "../guarantees.module.css";

type CommonProps = {
  canFilterByUser: boolean;
  userQuery: string;
  onUserQueryChange: (value: string) => void;
  selectedUserId?: number;
  selectedUser: AdminUserListItem | null;
  userOptions: AdminUserListItem[];
  userLoading: boolean;
  onSelectUser: (value: string) => void;
  onClear: () => void;
};

type WarrantyProps = CommonProps & {
  mode: "warranties";
  query: string;
  onQueryChange: (value: string) => void;
  planFilter: PlanoGarantia | "";
  onPlanFilterChange: (value: PlanoGarantia | "") => void;
};

type ClaimProps = CommonProps & {
  mode: "claims";
  query: string;
  onQueryChange: (value: string) => void;
  claimStatus: SinistroStatus | "";
  onClaimStatusChange: (value: SinistroStatus | "") => void;
};

type Props = WarrantyProps | ClaimProps;

export default function GuaranteeFilters(props: Props) {
  const isClaims = props.mode === "claims";
  const hasFilter = isClaims
    ? Boolean(
        props.query ||
        props.claimStatus ||
        props.selectedUserId ||
        props.userQuery,
      )
    : Boolean(
        props.query ||
        props.planFilter ||
        props.selectedUserId ||
        props.userQuery,
      );

  return (
    <div className={styles.warrantySearchToolbar}>
      <SearchField
        label={isClaims ? "Pesquisar pedidos" : "Pesquisar"}
        value={props.query}
        onValueChange={props.onQueryChange}
        placeholder={
          isClaims
            ? "Buscar pedidos de cobertura…"
            : "Buscar garantias e ofertas…"
        }
        aria-label={
          isClaims
            ? "Buscar pedidos de cobertura"
            : "Buscar garantias e ofertas"
        }
      />
      {isClaims ? (
        <SelectField
          label="Estado"
          value={props.claimStatus}
          onValueChange={(value) =>
            props.onClaimStatusChange(value as SinistroStatus | "")
          }
        >
          <option value="">Todos os estados</option>
          <option value="EM_ANALISE">Em análise</option>
          <option value="APROVADO">Aprovado</option>
          <option value="NAO_CONTEMPLADO_PELA_COBERTURA">
            Não contemplado
          </option>
        </SelectField>
      ) : (
        <SelectField
          label="Plano"
          value={props.planFilter}
          onValueChange={(value) =>
            props.onPlanFilterChange(value as PlanoGarantia | "")
          }
        >
          <option value="">Todos os planos</option>
          <option value="BASICO">Básico</option>
          <option value="INTERMEDIARIO">Intermediário</option>
          <option value="COMPLETO">Completo</option>
        </SelectField>
      )}
      {props.canFilterByUser ? (
        <div className={styles.warrantyUserFilter}>
          <SearchField
            label="Localizar usuário"
            value={props.userQuery}
            onValueChange={props.onUserQueryChange}
            placeholder="Nome ou e-mail…"
            aria-label={
              isClaims
                ? "Localizar usuário para filtrar pedidos de cobertura"
                : "Localizar usuário para filtrar garantias"
            }
          />
          <SelectField
            label="Filtrar por usuário"
            value={props.selectedUserId ? String(props.selectedUserId) : ""}
            onValueChange={props.onSelectUser}
            helpText={
              props.userLoading
                ? "Atualizando usuários…"
                : props.selectedUser
                  ? `Selecionado: ${props.selectedUser.email}`
                  : "Todos os usuários"
            }
          >
            <option value="">Todos os usuários</option>
            {props.userOptions.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nomeCompleto} · {item.email}
              </option>
            ))}
          </SelectField>
        </div>
      ) : null}
      <Button variant="secondary" disabled={!hasFilter} onClick={props.onClear}>
        Limpar
      </Button>
    </div>
  );
}
