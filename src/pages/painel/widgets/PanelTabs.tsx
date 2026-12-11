/** Export default: `PanelTabs`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel PanelTabs, responsável pela interface e interação do domínio Panel Tabs.
 *
 * @remarks
 * Contratos principais: `PanelTabs`.
 */
import { Button } from "../../../design-system";
import type { NavItem } from "../constants/homePanel.constants";
import type { SecaoPainel } from "../types/homePanel.types";
import styles from "../homePanel.module.css";

type Props = {
  items: readonly NavItem[];
  secao: SecaoPainel;
  onChange: (s: SecaoPainel) => void;
};

export default function PanelTabs({ items, secao, onChange }: Props) {
  return (
    <div className={styles.mobileTabs} aria-label="Navegação rápida">
      {items.slice(0, 5).map((item) => (
        <Button
          key={item.secao}
          type="button"
          className={secao === item.secao ? styles.tabActive : ""}
          onClick={() => onChange(item.secao)}
        >
          {item.rotulo}
        </Button>
      ))}
    </div>
  );
}
