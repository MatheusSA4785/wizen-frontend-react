/** Export default: `FormActions`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel FormActions, responsável pela interface e interação do domínio Form Actions.
 *
 * @remarks
 * Contratos principais: `FormActions`.
 */
import { Button } from "../../../design-system";
import styles from "../formPage.module.css";

type Props = {
  enviando: boolean;
  onVoltar: () => void;
};

export default function FormActions({ enviando, onVoltar }: Props) {
  return (
    <div className={styles.formActions}>
      <Button
        type="button"
        className={styles.secondaryButton}
        onClick={onVoltar}
        disabled={enviando}
      >
        Voltar ao painel
      </Button>

      <Button type="submit" className={styles.submitButton} disabled={enviando}>
        {enviando ? "Enviando..." : "Enviar atendimento"}
      </Button>
    </div>
  );
}
