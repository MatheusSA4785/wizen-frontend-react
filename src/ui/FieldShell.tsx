/**
 * Container acessível compartilhado pelos campos de formulário do Design System.
 */
import type { ReactNode } from "react";
import styles from "./ui.module.css";

export type FieldMeta = {
  label?: ReactNode;
  helpText?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
};

export function FieldShell({
  id,
  label,
  helpText,
  error,
  required,
  className,
  children,
}: FieldMeta & { id: string; children: ReactNode }) {
  const helpId = helpText ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={[styles.field, className ?? ""].filter(Boolean).join(" ")}>
      {label ? (
        <label className={styles.label} htmlFor={id}>
          {label}
          {required ? (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}
      {children}
      {helpText ? (
        <div id={helpId} className={styles.help}>
          {helpText}
        </div>
      ) : null}
      {error ? (
        <div id={errorId} className={styles.error} role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
}
