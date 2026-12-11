/**
 * Implementa o componente de painel CommercialActions, responsável pela interface e interação do domínio Commercial Actions.
 *
 * @remarks
 * Contratos principais: `CommercialActions`.
 */
import { Button } from "../../../../design-system";
import sharedStyles from "../shared.module.css";

type Props = {
  hasPayment: boolean;
  canViewCharge: boolean;
  canCreateNewVersion: boolean;
  onCreateBudget: () => void;
};

export function CommercialActions({
  canCreateNewVersion,
  onCreateBudget,
}: Props) {
  return (
    <div className={sharedStyles.actionRow}>
      {canCreateNewVersion ? (
        <Button variant="primary" size="sm" onClick={onCreateBudget}>
          Novo orçamento
        </Button>
      ) : null}
    </div>
  );
}
