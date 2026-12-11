/** Export default: `FormShell`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel FormShell, responsável pela interface e interação do domínio Form Shell.
 *
 * @remarks
 * Contratos principais: `FormShell`. Integrações de biblioteca: `react`.
 */
import type { ReactNode } from "react";

import Header from "../../../components/Header";

import styles from "../formPage.module.css";

type Props = {
  children: ReactNode;
};

export default function FormShell({ children }: Props) {
  return (
    <main className={styles.page}>
      <div className={styles.headerArea}>
        <Header />
      </div>

      <div className={styles.pageContent}>{children}</div>
    </main>
  );
}
