/**
 * Campos de texto multilinha, seleção, caixa de seleção e upload do Design System.
 */
import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { FieldShell, type FieldMeta } from "./FieldShell";
import styles from "./ui.module.css";

type TextareaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "value" | "defaultValue" | "onChange"
> &
  FieldMeta & {
    value: string;
    onValueChange: (value: string) => void;
  };

export const TextareaField = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function TextareaField(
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
        <textarea
          ref={ref}
          id={id}
          className={`${styles.control} ${styles.textarea}`}
          value={value ?? ""}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          onChange={(event) => onValueChange(event.currentTarget.value)}
          {...props}
        />
      </FieldShell>
    );
  },
);

type SelectProps = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "value" | "defaultValue" | "onChange"
> &
  FieldMeta & {
    value: string;
    onValueChange: (value: string) => void;
    children: ReactNode;
  };

export const SelectField = forwardRef<HTMLSelectElement, SelectProps>(
  function SelectField(
    {
      label,
      helpText,
      error,
      required,
      className,
      id: providedId,
      value,
      onValueChange,
      children,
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
        <select
          ref={ref}
          id={id}
          className={styles.control}
          value={value ?? ""}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          onChange={(event) => onValueChange(event.currentTarget.value)}
          {...props}
        >
          {children}
        </select>
      </FieldShell>
    );
  },
);

type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "checked" | "defaultChecked" | "onChange" | "value"
> & {
  label: ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  helpText?: ReactNode;
  error?: ReactNode;
  className?: string;
};

export const CheckboxField = forwardRef<HTMLInputElement, CheckboxProps>(
  function CheckboxField(
    {
      label,
      checked,
      onCheckedChange,
      helpText,
      error,
      className,
      id: providedId,
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const id = providedId ?? generatedId;
    return (
      <div
        className={[styles.field, className ?? ""].filter(Boolean).join(" ")}
      >
        <label className={styles.checkboxRow} htmlFor={id}>
          <input
            ref={ref}
            id={id}
            type="checkbox"
            checked={Boolean(checked)}
            onChange={(event) => onCheckedChange(event.currentTarget.checked)}
            {...props}
          />
          <span>{label}</span>
        </label>
        {helpText ? <div className={styles.help}>{helpText}</div> : null}
        {error ? (
          <div className={styles.error} role="alert">
            {error}
          </div>
        ) : null}
      </div>
    );
  },
);

type FileProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "defaultValue" | "onChange"
> &
  FieldMeta & {
    onFilesChange: (files: File[]) => void;
  };

export const FileField = forwardRef<HTMLInputElement, FileProps>(
  function FileField(
    {
      label,
      helpText,
      error,
      required,
      className,
      id: providedId,
      onFilesChange,
      multiple,
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const id = providedId ?? generatedId;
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
          type="file"
          className={`${styles.control} ${styles.fileControl}`}
          multiple={multiple}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          onChange={(event) =>
            onFilesChange(Array.from(event.currentTarget.files ?? []))
          }
          {...props}
        />
      </FieldShell>
    );
  },
);
