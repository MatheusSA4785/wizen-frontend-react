/** Export default: `LoadingPanel`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel LoadingPanel, responsável pela interface e interação do domínio Loading Panel.
 *
 * @remarks
 * Contratos principais: `LoadingPanel`.
 */
import styles from "./accountPrivacy.module.css";
export default function LoadingPanel() {
  return (
    <main className={styles.loadingScreen}>
      <div className={styles.loadingMark}>W</div>
      <strong>WIZEN Atendimento</strong>
      <span>Carregando painel…</span>
    </main>
  );
}
