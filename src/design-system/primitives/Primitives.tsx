/**
 * Implementa o componente React Primitives e coordena sua responsabilidade de interface no fluxo em que é consumido.
 *
 * @remarks
 * Contratos principais: `Badge`, `Card`, `Heading`, `PageTitle`, `SectionTitle`, `SeverityBadge`, `SeverityLevel`, `Skeleton`, `Spinner`, `Surface`, `Text`. Integrações de biblioteca: `react`.
 */
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import styles from "./primitives.module.css";

type TextTone = "default" | "muted" | "inverse";
export function Text({
  children,
  tone = "default",
  className,
  ...props
}: ComponentPropsWithoutRef<"p"> & { tone?: TextTone }) {
  return (
    <p
      className={[
        styles.text,
        tone === "muted"
          ? styles.muted
          : tone === "inverse"
            ? styles.inverse
            : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </p>
  );
}

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export function Heading({
  level = 2,
  children,
  className,
  ...props
}: Omit<ComponentPropsWithoutRef<"h2">, "children"> & {
  level?: HeadingLevel;
  children: ReactNode;
}) {
  const Tag = `h${level}` as ElementType;
  return (
    <Tag
      className={[styles.heading, className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </Tag>
  );
}
export function PageTitle(
  props: Omit<ComponentPropsWithoutRef<"h1">, "className"> & {
    className?: string;
  },
) {
  return (
    <h1
      {...props}
      className={[styles.heading, styles.pageTitle, props.className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
export function SectionTitle(
  props: Omit<ComponentPropsWithoutRef<"h2">, "className"> & {
    className?: string;
  },
) {
  return (
    <h2
      {...props}
      className={[styles.heading, styles.sectionTitle, props.className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}

export function Badge({
  className,
  ...props
}: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      {...props}
      className={[styles.badge, className].filter(Boolean).join(" ")}
    />
  );
}
export type SeverityLevel = 1 | 2 | 3 | 4 | 5;
export function SeverityBadge({
  level,
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"span"> & { level: SeverityLevel }) {
  return (
    <span
      {...props}
      className={[
        styles.badge,
        styles.severity,
        styles[`severity${level}`],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children ?? `Gravidade ${level}`}
    </span>
  );
}

export function Surface({
  className,
  ...props
}: ComponentPropsWithoutRef<"section">) {
  return (
    <section
      {...props}
      className={[styles.surface, className].filter(Boolean).join(" ")}
    />
  );
}
export function Card({
  className,
  ...props
}: ComponentPropsWithoutRef<"article">) {
  return (
    <article
      {...props}
      className={[styles.surface, styles.card, className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
export function Spinner({ label = "Carregando" }: { label?: string }) {
  return <span className={styles.spinner} role="status" aria-label={label} />;
}
export function Skeleton({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      {...props}
      aria-hidden="true"
      className={[styles.skeleton, className].filter(Boolean).join(" ")}
    />
  );
}
