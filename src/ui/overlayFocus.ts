/**
 * Define contratos, funções ou utilidades TypeScript associados a overlay Focus.
 *
 * @remarks
 * Contratos principais: `OVERLAY_FOCUSABLE`, `useOverlayFocus`. Efeitos observáveis: alteração/leitura do DOM, listeners/eventos do navegador.
 */
import {
  useCallback,
  useEffect,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from "react";

export const OVERLAY_FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

const OVERLAY_FORM_CONTROL = [
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[data-overlay-initial-focus='true']",
].join(",");

type Options = {
  open: boolean;
  containerRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  closeOnEscape?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
};

/**
 * Infraestrutura única de foco para Modal/Drawer/overlays WIZEN.
 * Controla foco inicial, confinamento por Tab, Escape, scroll do body
 * e retorno do foco ao gatilho original.
 */
export function useOverlayFocus({
  open,
  containerRef,
  onClose,
  closeOnEscape = true,
  initialFocusRef,
}: Options) {
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    triggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => {
      const target =
        initialFocusRef?.current ??
        containerRef.current?.querySelector<HTMLElement>(
          OVERLAY_FORM_CONTROL,
        ) ??
        containerRef.current;
      target?.focus();
    });
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [containerRef, initialFocusRef, open]);

  const onKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLElement>) => {
      if (event.key === "Escape" && closeOnEscape) {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = Array.from(
        containerRef.current?.querySelectorAll<HTMLElement>(
          OVERLAY_FOCUSABLE,
        ) ?? [],
      ).filter(
        (element) =>
          !element.hasAttribute("disabled") &&
          element.getAttribute("aria-hidden") !== "true",
      );

      if (focusables.length === 0) {
        event.preventDefault();
        containerRef.current?.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [closeOnEscape, containerRef, onClose],
  );

  return { onKeyDown };
}
