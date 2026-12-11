/**
 * Implementa o componente compartilhado Toast e o comportamento de interface associado a Toast.
 *
 * @remarks
 * Contratos principais: `ToastProvider`. Integrações de biblioteca: `react-dom`. Efeitos observáveis: alteração/leitura do DOM, listeners/eventos do navegador, temporizadores.
 */
import { Button } from "../../design-system";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import styles from "./toast.module.css";
import {
  ToastContext,
  DEFAULT_DURATION,
  DEFAULT_TITLES,
  EXIT_DURATION,
  generateId,
  type ToastContextData,
  type ToastData,
  type ToastOptions,
  type ToastType,
} from "./toast-context";

// Paths de cada ícone, indexados por tipo, para evitar um switch/case repetitivo
const ICON_PATHS: Record<ToastType, ReactNode> = {
  success: (
    <path
      d="M20 6L9 17l-5-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  error: (
    <path
      d="M18 6L6 18M6 6l12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  ),
  warning: (
    <>
      <path
        d="M12 3L2.5 20h19L12 3z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 9v5M12 17.5v.01"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
  info: (
    <>
      <circle
        cx="12"
        cy="12"
        r="9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 10v6M12 7.5v.01"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
};

// Ícone SVG correspondente ao tipo do toast
function ToastIcon({ type }: { type: ToastType }) {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
      {ICON_PATHS[type]}
    </svg>
  );
}

interface ToastItemProps {
  toast: ToastData;
  onRemove: (id: string) => void;
}

// Renderiza um toast individual, controlando sua barra de progresso e auto-remoção
function ToastItem({ toast, onRemove }: ToastItemProps) {
  const [progress, setProgress] = useState(100);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (toast.duration <= 0) return;

    const { duration, id } = toast;

    const tick = (timestamp: number) => {
      if (startTimeRef.current === null) startTimeRef.current = timestamp;

      const elapsed = timestamp - startTimeRef.current;
      setProgress(Math.max(0, 100 - (elapsed / duration) * 100));

      if (elapsed < duration) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    const timeoutId = window.setTimeout(() => onRemove(id), duration);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [toast.duration, toast.id, onRemove, toast]);

  return (
    <article
      className={`${styles.toast} ${styles[toast.type]} ${toast.closing ? styles.closing : ""}`}
      role={toast.type === "error" ? "alert" : "status"}
      aria-live={toast.type === "error" ? "assertive" : "polite"}
    >
      <div className={styles.iconContainer}>
        <ToastIcon type={toast.type} />
      </div>

      <div className={styles.content}>
        <strong className={styles.title}>{toast.title}</strong>
        <p className={styles.message}>{toast.message}</p>
      </div>

      <Button
        type="button"
        className={styles.closeButton}
        onClick={() => onRemove(toast.id)}
        aria-label="Fechar notificação"
      >
        <svg
          viewBox="0 0 24 24"
          className={styles.closeIcon}
          aria-hidden="true"
        >
          <path
            d="M6 6l12 12M18 6L6 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </Button>

      {toast.duration > 0 && (
        <div className={styles.progressTrack}>
          <div className={styles.progress} style={{ width: `${progress}%` }} />
        </div>
      )}
    </article>
  );
}

interface ToastContainerProps {
  toasts: ToastData[];
  onRemove: (id: string) => void;
}

// Renderiza a pilha de toasts via portal, direto no body
function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  // O portal usa um nó estático fora de #root. Isso impede que bibliotecas ou
  // extensões que alterem o <body> entrem em conflito com a árvore gerenciada
  // pelo React durante mount/unmount.
  const portalRoot = document.getElementById("toast-root");
  if (!portalRoot) return null;

  return createPortal(
    <div className={styles.container} aria-label="Notificações">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>,
    portalRoot,
  );
}

interface ToastProviderProps {
  children: ReactNode;
}

// Provider que expõe o contexto de toasts para a aplicação
export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const removeToast = useCallback((id: string) => {
    // Marca como "fechando" para disparar a animação de saída antes de remover
    setToasts((current) =>
      current.map((toast) =>
        toast.id === id ? { ...toast, closing: true } : toast,
      ),
    );

    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, EXIT_DURATION);
  }, []);

  const showToast = useCallback(
    ({
      type = "info",
      title,
      message,
      duration = DEFAULT_DURATION,
    }: ToastOptions): string => {
      const id = generateId();

      setToasts((current) => [
        ...current,
        {
          id,
          type,
          title: title ?? DEFAULT_TITLES[type],
          message,
          duration,
          closing: false,
        },
      ]);

      return id;
    },
    [],
  );

  // Atalhos por tipo, todos delegando para showToast
  const success = useCallback(
    (
      message: string,
      title = DEFAULT_TITLES.success,
      duration = DEFAULT_DURATION,
    ) => showToast({ type: "success", title, message, duration }),
    [showToast],
  );

  const error = useCallback(
    (
      message: string,
      title = DEFAULT_TITLES.error,
      duration = DEFAULT_DURATION,
    ) => showToast({ type: "error", title, message, duration }),
    [showToast],
  );

  const warning = useCallback(
    (
      message: string,
      title = DEFAULT_TITLES.warning,
      duration = DEFAULT_DURATION,
    ) => showToast({ type: "warning", title, message, duration }),
    [showToast],
  );

  const info = useCallback(
    (
      message: string,
      title = DEFAULT_TITLES.info,
      duration = DEFAULT_DURATION,
    ) => showToast({ type: "info", title, message, duration }),
    [showToast],
  );

  const clearToasts = useCallback(() => {
    setToasts((current) =>
      current.map((toast) => ({ ...toast, closing: true })),
    );
    window.setTimeout(() => setToasts([]), EXIT_DURATION);
  }, []);

  const value = useMemo<ToastContextData>(
    () => ({
      showToast,
      success,
      error,
      warning,
      info,
      removeToast,
      clearToasts,
    }),
    [showToast, success, error, warning, info, removeToast, clearToasts],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  );
}
