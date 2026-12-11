/**
 * Implementa o componente React Drawer e coordena sua responsabilidade de interface no fluxo em que é consumido.
 *
 * @remarks
 * Contratos principais: `Drawer`. Integrações de biblioteca: `react`, `react-dom`. Efeitos observáveis: alteração/leitura do DOM.
 */
import { useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button } from "./Button";
import { SectionTitle } from "./Typography";
import { useOverlayFocus } from "./overlayFocus";
import styles from "./ui.module.css";

type DrawerProps = {
  open: boolean;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  onClose: () => void;
  closeOnEscape?: boolean;
  width?: "md" | "wide";
};

export function Drawer({
  open,
  title,
  description,
  children,
  footer,
  onClose,
  closeOnEscape = true,
  width = "wide",
}: DrawerProps) {
  const titleId = useId();
  const descriptionId = useId();
  const drawerRef = useRef<HTMLElement>(null);
  const { onKeyDown } = useOverlayFocus({
    open,
    containerRef: drawerRef,
    onClose,
    closeOnEscape,
  });

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className={styles.drawerOverlay} role="presentation">
      <div
        className={styles.drawerBackdrop}
        onMouseDown={() => {
          if (closeOnEscape) onClose();
        }}
      />
      <aside
        ref={drawerRef}
        className={[styles.drawerRoot, width === "md" ? styles.drawerMd : ""]
          .filter(Boolean)
          .join(" ")}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        onKeyDown={onKeyDown}
      >
        <header className={styles.drawerHeaderUi}>
          <div className={styles.dialogHeading}>
            <SectionTitle id={titleId}>{title}</SectionTitle>
            {description ? (
              <p id={descriptionId} className={styles.dialogDescription}>
                {description}
              </p>
            ) : null}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="Fechar painel"
          >
            ×
          </Button>
        </header>
        <div className={styles.drawerBodyUi}>{children}</div>
        {footer ? (
          <footer className={styles.drawerFooterUi}>{footer}</footer>
        ) : null}
      </aside>
    </div>,
    document.body,
  );
}
