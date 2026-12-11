/** Export default: `Footer`, principal contrato consumível deste módulo. */
import { Button } from "../design-system";
import wizenIcon from "../assets/wizen-icon.png";
import styles from "./footer.module.css";

type FooterProps = { variant?: "brand" | "surface" };

export default function Footer({ variant = "surface" }: FooterProps) {
  return (
    <footer className={`${styles.footer} ${styles[variant]}`}>
      <div className={styles.footerInner}>
        <div className={styles.footerCopy}>
          {variant === "brand" && (
            <img
              className={styles.footerLogo}
              src={wizenIcon}
              alt=""
              aria-hidden="true"
            />
          )}
          <p>© 2026 WIZEN. Todos os direitos reservados.</p>
        </div>
        <nav aria-label="Documentos legais e privacidade">
          <a href="/legal/privacidade.html">Política de Privacidade</a>
          <a href="/legal/termos-de-uso.html">Termos de Uso</a>
          <a href="/legal/cookies-e-armazenamento.html">Cookies e armazenamento</a>
          <Button
            variant="ghost"
            type="button"
            onClick={() => window.dispatchEvent(new Event("wizen:open-cookie-preferences"))}
          >
            Preferências
          </Button>
        </nav>
      </div>
    </footer>
  );
}
