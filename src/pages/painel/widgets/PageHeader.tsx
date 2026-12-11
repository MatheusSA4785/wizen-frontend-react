/** Export default: `PageHeader`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel PageHeader, responsável pela interface e interação do domínio Page Header.
 *
 * @remarks
 * Contratos principais: `PageHeader`.
 */
import { Heading } from "../../../design-system";
import type { Cargo, SecaoPainel } from "../types/homePanel.types";
import { cargoLabel } from "../utils/homePanel.utils";
import styles from "./PageHeader.module.css";
import sharedStyles from "./shared.module.css";

type Props = { cargo: Cargo; secao: SecaoPainel; globalView: boolean };

export default function PageHeader({ cargo, secao, globalView }: Props) {
  const labels: Record<SecaoPainel, string> = {
    visao: globalView ? "Visão geral e fila" : "Meus atendimentos",
    fila: globalView ? "Fila de atendimento" : "Meus protocolos",
    historico: "Histórico",
    "novo-atendimento": "Novo atendimento",
    garantias: "Garantias",
    sinistros: "Pedidos de cobertura",
    usuarios: "Pessoas",
    tecnicos: "Equipe técnica",
    relatorios: "Relatórios",
    configuracoes: "Orientações",
    conta: "Minha conta",
  };
  return (
    <div className={styles.pageHeader}>
      <div>
        <span className={sharedStyles.eyebrow}>{cargoLabel(cargo)}</span>
        <Heading level={1}>{labels[secao]}</Heading>
      </div>
      {globalView && (secao === "visao" || secao === "fila") && (
        <p>
          <strong>Prioridade da fila:</strong> G5 → G4 → G3 → G2 → G1; quando a
          prioridade é igual, quem abriu antes vem primeiro.
        </p>
      )}
    </div>
  );
}
