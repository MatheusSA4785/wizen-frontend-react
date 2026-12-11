/**
 * Implementa o componente React Notice e coordena sua responsabilidade de interface no fluxo em que é consumido.
 *
 * @remarks
 * Contratos principais: `Notice`. Integrações de biblioteca: `react`.
 */
import type { HTMLAttributes, ReactNode } from "react";
import styles from "./ui.module.css";

type Props = HTMLAttributes<HTMLDivElement> & {
  tone?: "info" | "success" | "warning" | "danger";
  children: ReactNode;
};

export function Notice({
  tone = "info",
  className,
  children,
  ...props
}: Props) {
  const toneClass =
    tone === "success"
      ? styles.noticeSuccess
      : tone === "warning"
        ? styles.noticeWarning
        : tone === "danger"
          ? styles.noticeDanger
          : styles.noticeInfo;
  return (
    <div
      className={[styles.notice, toneClass, className ?? ""]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
