/**
 * Implementa o componente de painel GuaranteeSummary, responsável pela interface e interação do domínio Guarantee Summary.
 *
 * @remarks
 * Contratos principais: `GuaranteeSummary`.
 */
import type { Garantia } from "../../types/homePanel.types";
import { dataHora } from "../../utils/homePanel.utils";
import OwnerIdentity from "../OwnerIdentity";
import { guaranteeStatusLabel } from "./guaranteeLabels";

type Props = { guarantees: Garantia[]; showOwner: boolean };

export function GuaranteeSummary({ guarantees, showOwner }: Props) {
  return (
    <>
      {guarantees.map((item) => (
        <article key={`g${item.id}`}>
          <OwnerIdentity
            owner={item.proprietario}
            visible={showOwner}
            compact
            label="Proprietário da garantia"
          />
          <div>
            <span>Garantia · {item.plano}</span>
            <strong>{guaranteeStatusLabel(item.status)}</strong>
            <small>
              {dataHora(item.inicioVigencia)} → {dataHora(item.fimVigencia)}
            </small>
          </div>
        </article>
      ))}
    </>
  );
}
