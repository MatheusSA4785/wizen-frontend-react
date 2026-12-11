/**
 * Cabeçalho de cadastro de técnico e exibição única da senha temporária gerada.
 */
import { Button, Heading } from "../../../../design-system";
import styles from "../peopleManagement.module.css";
import sharedStyles from "../shared.module.css";

type Props = {
  temporaryPassword?: string | null;
  onOpenCreate: () => void;
};

export function TechnicianHeaderCard({
  temporaryPassword,
  onOpenCreate,
}: Props) {
  return (
    <section className={sharedStyles.modulePanel}>
      <span className={sharedStyles.eyebrow}>Equipe técnica</span>
      <Heading level={2}>Gestão de técnicos</Heading>
      <p>
        Cadastre técnicos em uma tarefa focada. A senha temporária é exibida
        somente após a criação ou regeneração.
      </p>
      <Button variant="primary" onClick={onOpenCreate}>
        Adicionar técnico
      </Button>
      {temporaryPassword ? (
        <div className={styles.credentialBox}>
          <span>Senha temporária — copie agora</span>
          <code>{temporaryPassword}</code>
          <Button
            type="button"
            variant="secondary"
            onClick={() => void navigator.clipboard.writeText(temporaryPassword)}
          >
            Copiar senha
          </Button>
        </div>
      ) : null}
    </section>
  );
}
