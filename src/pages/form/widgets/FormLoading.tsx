/** Export default: `FormLoading`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel FormLoading, responsável pela interface e interação do domínio Form Loading.
 *
 * @remarks
 * Contratos principais: `FormLoading`.
 */
import styles from "../formPage.module.css";

export default function FormLoading() {
  return (
    <div className={styles.loading} role="status" aria-live="polite">
      <div className={styles.loadingSpinner} aria-hidden="true" />
      <span>Validando sessão...</span>
    </div>
  );
}
