/**
 * Implementa o componente React Button e coordena sua responsabilidade de interface no fluxo em que é consumido.
 *
 * @remarks
 * Contratos principais: `Button`, `ButtonProps`, `ButtonSize`, `ButtonVariant`. Integrações de biblioteca: `react`.
 */
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import styles from "./ui.module.css";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  loadingLabel?: string;
  disabledReason?: string;
  children?: ReactNode;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "secondary",
      size = "md",
      loading = false,
      fullWidth = false,
      loadingLabel = "Processando…",
      disabledReason,
      className,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref,
  ) {
    const classes = [
      styles.button,
      styles[variant],
      size !== "md" ? styles[size] : "",
      fullWidth ? styles.full : "",
      loading ? styles.loading : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        title={
          props.title ??
          (disabled && disabledReason ? disabledReason : undefined)
        }
        data-disabled-reason={
          disabled && disabledReason ? disabledReason : undefined
        }
        {...props}
      >
        {loading ? (
          <span className={styles.spinner} aria-hidden="true" />
        ) : null}
        <span>{loading ? loadingLabel : children}</span>
      </button>
    );
  },
);
