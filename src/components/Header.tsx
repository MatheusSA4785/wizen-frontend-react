/** Export default: `Header`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente compartilhado Header e o comportamento de interface associado a Header.
 *
 * @remarks
 * Contratos principais: `Header`. Integrações de biblioteca: `react`, `react-router-dom`.
 */
import { IconButton } from "../design-system";
import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";
import wizenLogo from "../assets/wizen-atendimento-logo-crop.png";
import { getAuthStatus } from "../services/auth.service";
import styles from "./header.module.css";

type HeaderProps = {
  variant?: "hero" | "surface";
};

export default function Header({ variant = "surface" }: HeaderProps) {
  const [isLogged, setLogged] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    let active = true;
    void getAuthStatus()
      .then((status) => {
        if (active) setLogged(status.isLogado);
      })
      .catch(() => {
        if (active) setLogged(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`${styles.header} ${styles[variant]}`}
      data-header-variant={variant}
    >
      <nav className={styles.headerNav} aria-label="Navegação pública">
        <Link
          to="/"
          className={styles.logoLink}
          aria-label="WIZEN - início"
          onClick={closeMenu}
        >
          <img
            className={styles.logo}
            src={wizenLogo}
            alt="WIZEN Atendimento"
          />
        </Link>

        <IconButton
          label={menuOpen ? "Fechar menu" : "Abrir menu"}
          className={styles.menuToggle}
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-controls={menuId}
        >
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </IconButton>

        <ul
          id={menuId}
          className={`${styles.navList} ${menuOpen ? styles.navListOpen : ""}`}
        >
          <li>
            <a href="/#sobre" onClick={closeMenu}>
              SOBRE-NÓS
            </a>
          </li>
          <li>
            <a href="/#servicos" onClick={closeMenu}>
              SERVIÇOS
            </a>
          </li>
          <li>
            <a href="/#atendimento" onClick={closeMenu}>
              ATENDIMENTO
            </a>
          </li>
          <li>
            <Link
              className={styles.accountLink}
              to={isLogged ? "/painel" : "/auth"}
              onClick={closeMenu}
            >
              <span aria-hidden="true">{isLogged ? "↗" : "●"}</span>
              {isLogged ? "PAINEL" : "ENTRAR"}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
