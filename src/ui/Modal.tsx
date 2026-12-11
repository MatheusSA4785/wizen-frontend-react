/**
 * Implementa o componente React Modal e coordena sua responsabilidade de interface no fluxo em que é consumido.
 *
 * @remarks
 * Contratos principais: `ConfirmDialog`, `Modal`. Integrações de biblioteca: `react-dom`. Efeitos observáveis: alteração/leitura do DOM.
 */
import {
  createRef,
  useId,
  useMemo,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { Button, type ButtonProps } from "./Button";
import { SectionTitle } from "./Typography";
import { useOverlayFocus } from "./overlayFocus";
import { ModalContext } from "./modalContext";
import styles from "./ui.module.css";

type ModalSize = "md" | "wide" | "fullscreen";

type ModalProps = {
  open: boolean;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  onClose: () => void;
  size?: ModalSize;
  closeOnEscape?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
};

export function Modal({
  open,
  title,
  description,
  children,
  footer,
  onClose,
  size = "md",
  closeOnEscape = true,
  initialFocusRef,
}: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const { onKeyDown } = useOverlayFocus({
    open,
    containerRef: dialogRef,
    onClose,
    closeOnEscape,
    initialFocusRef,
  });

  if (!open || typeof document === "undefined") return null;
  const dialogClass = [
    styles.dialog,
    size === "wide" ? styles.dialogWide : "",
    size === "fullscreen" ? styles.dialogFullscreen : "",
  ]
    .filter(Boolean)
    .join(" ");

  return createPortal(
    <div
      className={styles.overlay}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && closeOnEscape) onClose();
      }}
    >
      <ModalContext.Provider value>
        <div
          ref={dialogRef}
          className={dialogClass}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={description ? descriptionId : undefined}
          tabIndex={-1}
          onKeyDown={onKeyDown}
        >
          <header className={styles.dialogHeader}>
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
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Fechar janela"
            >
              ×
            </Button>
          </header>
          <div className={styles.dialogBody}>{children}</div>
          {footer ? (
            <footer className={styles.dialogFooter}>{footer}</footer>
          ) : null}
        </div>
      </ModalContext.Provider>
    </div>,
    document.body,
  );
}

type ConfirmDialogProps = {
  open: boolean;
  title: ReactNode;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  variant?: ButtonProps["variant"];
  loading?: boolean;
  onConfirm: () => void | Promise<void>;
  onClose: () => void;
};

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancelar",
  variant = "danger",
  loading = false,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const cancelRef = useMemo(() => createRef<HTMLButtonElement>(), []);
  return (
    <Modal
      open={open}
      title={title}
      description={description}
      onClose={onClose}
      initialFocusRef={cancelRef}
      closeOnEscape={!loading}
      footer={
        <>
          <Button
            ref={cancelRef}
            variant="secondary"
            onClick={onClose}
            disabled={loading}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={variant}
            loading={loading}
            onClick={() => void onConfirm()}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <span className="srOnly">
        Confirme a ação após revisar a consequência descrita acima.
      </span>
    </Modal>
  );
}
