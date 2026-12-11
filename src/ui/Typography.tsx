/**
 * Implementa o componente React Typography e coordena sua responsabilidade de interface no fluxo em que é consumido.
 *
 * @remarks
 * Contratos principais: `Heading`, `MinorTitle`, `PageTitle`, `SectionTitle`, `SubsectionTitle`. Integrações de biblioteca: `react`.
 */
import type { HTMLAttributes, ReactNode } from "react";
import styles from "./ui.module.css";

type HeadingLevel = 1 | 2 | 3 | 4;
type Props = HTMLAttributes<HTMLHeadingElement> & {
  level?: HeadingLevel;
  children?: ReactNode;
};

export function Heading({ level = 2, className, children, ...props }: Props) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={[styles.heading, styles[`h${level}`], className ?? ""]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function PageTitle(props: Omit<Props, "level">) {
  return <Heading level={1} {...props} />;
}
export function SectionTitle(props: Omit<Props, "level">) {
  return <Heading level={2} {...props} />;
}
export function SubsectionTitle(props: Omit<Props, "level">) {
  return <Heading level={3} {...props} />;
}
export function MinorTitle(props: Omit<Props, "level">) {
  return <Heading level={4} {...props} />;
}
