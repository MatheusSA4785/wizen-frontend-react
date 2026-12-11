/** Export default: `Sidebar`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel Sidebar, responsável pela interface e interação do domínio Sidebar.
 *
 * @remarks
 * Contratos principais: `Sidebar`.
 */
import logo from "../../../assets/wizen-atendimento-logo-crop.png";
import type { NavItem } from "../constants/homePanel.constants";
import type { PerfilSessao, SecaoPainel } from "../types/homePanel.types";
import { cargoLabel } from "../utils/homePanel.utils";
import styles from "../homePanel.module.css";

type Props = {
  perfil: PerfilSessao;
  items: readonly NavItem[];
  secao: SecaoPainel;
  aberto: boolean;
  onChange: (secao: SecaoPainel) => void;
};

export default function Sidebar({
  perfil,
  items,
  secao,
  aberto,
  onChange,
}: Props) {
  return (
    <aside
      className={`${styles.sidebar} ${aberto ? styles.sidebarOpen : ""}`}
      aria-label="Menu principal do painel"
    >
      <div className={styles.brand}>
        <img src={logo} alt="WIZEN Atendimento" />
      </div>
      <div className={styles.rolePill}>Acesso</div>
      <nav className={styles.navList} aria-label="Seções do painel">
        {items.map((item) => {
          const active = secao === item.secao;
          return (
            <button
              key={item.secao}
              type="button"
              onClick={() => onChange(item.secao)}
              className={`${styles.navButton} ${active ? styles.navButtonActive : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <span className={styles.navIcon} aria-hidden="true">
                {item.icone}
              </span>
              <span className={styles.navLabel}>{item.rotulo}</span>
            </button>
          );
        })}
      </nav>
      <div className={styles.sidebarFooter}>
        <strong title={perfil.nomeCompleto}>{perfil.nomeCompleto}</strong>
        <span>{cargoLabel(perfil.cargo)}</span>
        <small title={perfil.email}>{perfil.email}</small>
      </div>
    </aside>
  );
}
