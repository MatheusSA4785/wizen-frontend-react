/**
 * Implementa os campos de entrada de texto, senha, e-mail e busca do Design System
 * e reexporta os demais campos de `SelectionFields`.
 *
 * @remarks
 * Contratos principais: `CheckboxField`, `EmailField`, `FileField`, `PasswordField`, `SearchField`, `SelectField`, `TextField`, `TextareaField`.
 */
import {
  forwardRef,
  useId,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
} from "react";
import { FieldShell, type FieldMeta } from "./FieldShell";
import styles from "./ui.module.css";

export {
  CheckboxField,
  FileField,
  SelectField,
  TextareaField,
} from "./SelectionFields";

type TextProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange"
> &
  FieldMeta & {
    value: string;
    onValueChange: (value: string) => void;
  };

export const TextField = forwardRef<HTMLInputElement, TextProps>(
  function TextField(
    {
      label,
      helpText,
      error,
      required,
      className,
      id: providedId,
      value,
      onValueChange,
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const id = providedId ?? generatedId;
    const describedBy =
      [helpText ? `${id}-help` : "", error ? `${id}-error` : ""]
        .filter(Boolean)
        .join(" ") || undefined;
    return (
      <FieldShell
        id={id}
        label={label}
        helpText={helpText}
        error={error}
        required={required}
        className={className}
      >
        <input
          ref={ref}
          id={id}
          className={styles.control}
          value={value ?? ""}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            onValueChange(event.currentTarget.value)
          }
          {...props}
        />
      </FieldShell>
    );
  },
);

type PasswordProps = Omit<TextProps, "type">;

export const PasswordField = forwardRef<HTMLInputElement, PasswordProps>(
  function PasswordField(
    {
      label,
      helpText,
      error,
      required,
      className,
      id: providedId,
      value,
      onValueChange,
      autoComplete = "current-password",
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const id = providedId ?? generatedId;
    const [visible, setVisible] = useState(false);
    const describedBy =
      [helpText ? `${id}-help` : "", error ? `${id}-error` : ""]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
      <FieldShell
        id={id}
        label={label}
        helpText={helpText}
        error={error}
        required={required}
        className={className}
      >
        <div className={styles.passwordWrap}>
          <input
            ref={ref}
            id={id}
            className={`${styles.control} ${styles.passwordControl}`}
            type={visible ? "text" : "password"}
            value={value ?? ""}
            required={required}
            autoComplete={autoComplete}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={describedBy}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              onValueChange(event.currentTarget.value)
            }
            {...props}
          />
          <button
            type="button"
            className={styles.passwordToggle}
            onClick={() => setVisible((current) => !current)}
            aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={visible}
            aria-controls={id}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12Z" />
              <circle cx="12" cy="12" r="2.6" />
              {visible ? <path d="M4 4 20 20" /> : null}
            </svg>
          </button>
        </div>
      </FieldShell>
    );
  },
);

export const EmailField = forwardRef<HTMLInputElement, TextProps>(
  function EmailField(props, ref) {
    return (
      <TextField
        ref={ref}
        type="email"
        inputMode="email"
        autoComplete="email"
        {...props}
      />
    );
  },
);

export const SearchField = forwardRef<HTMLInputElement, TextProps>(
  function SearchField(props, ref) {
    return <TextField ref={ref} type="search" {...props} />;
  },
);
