/** Export default: `Topbar`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel Topbar, responsável pela interface e interação do domínio Topbar.
 *
 * @remarks
 * Contratos principais: `Topbar`. Integrações de biblioteca: `react`.
 */
import { useState } from "react";
import { PreferencesDialog } from "../../../preferences";
import { Button, SearchField } from "../../../design-system";
import type { PerfilSessao } from "../types/homePanel.types";
import { cargoLabel } from "../utils/homePanel.utils";
import styles from "../homePanel.module.css";
import { useNavigate } from "react-router-dom";

type Props = {
  perfil: PerfilSessao;
  busca: string;
  showSearch: boolean;
  onBusca: (v: string) => void;
  onMenu: () => void;
  onAtualizar: () => void;
  onSair: () => void;
};

export default function Topbar({
  perfil,
  busca,
  showSearch,
  onBusca,
  onMenu,
  onAtualizar,
  onSair,
}: Props) {
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const navigate = useNavigate();
  const inicial = perfil.nomeCompleto?.trim().slice(0, 1).toUpperCase() || "U";
  return (
    <>
      <header className={styles.topbar}>
        <Button
          variant="ghost"
          className={styles.menuButton}
          onClick={onMenu}
          aria-label="Abrir menu"
        >
          ☰
        </Button>
        {showSearch ? (
          <div className={styles.searchBox}>
            <SearchField
              value={busca}
              onValueChange={onBusca}
              placeholder="Buscar nesta página…"
              aria-label="Buscar nesta página"
            />
          </div>
        ) : (
          <div className={styles.topbarTitle}>WIZEN Atendimento</div>
        )}
        <div className={styles.topActions}>
          <Button
            variant="ghost"
            className={styles.refreshButton}
            onClick={() => setPreferencesOpen(true)}
            aria-label="Abrir preferências de aparência e acessibilidade"
          >
            Preferências
          </Button>
          <Button
            variant="secondary"
            className={styles.refreshButton}
            onClick={onAtualizar}
          >
            Atualizar
          </Button>
          <div
            className={styles.userArea}
            onClick={() => {
              navigate("/painel?secao=conta", { replace: true });
            }}
          >
            <div className={styles.avatar} aria-hidden="true">
              {inicial}
            </div>
            <div className={styles.userInfo}>
              <strong>{perfil.nomeCompleto}</strong>
              <span>{cargoLabel(perfil.cargo)}</span>
            </div>
          </div>
          <Button
            variant="ghost"
            className={styles.logoutButton}
            onClick={onSair}
          >
            Sair
          </Button>
        </div>
      </header>
      <PreferencesDialog
        open={preferencesOpen}
        onClose={() => setPreferencesOpen(false)}
      />
    </>
  );
}
