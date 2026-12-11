/**
 * Implementa o componente React IconButton e coordena sua responsabilidade de interface no fluxo em que é consumido.
 *
 * @remarks
 * Contratos principais: `IconButton`. Integrações de biblioteca: `react`.
 */
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./iconButton.module.css";

export function IconButton({
  label,
  children,
  className,
  type = "button",
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> & {
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      type={type}
      aria-label={label}
      className={[styles.button, className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
