/**
 * Card informativo com os planos de referência de garantia pós-serviço.
 */
import { Heading } from "../../../../design-system";
import styles from "../guarantees.module.css";
import sharedStyles from "../shared.module.css";

export function WarrantyReferencePlans() {
  return (
    <section className={sharedStyles.modulePanel}>
      <span className={sharedStyles.eyebrow}>Planos de referência</span>
      <Heading level={2}>Básico, Intermediário e Completo</Heading>
      <div className={styles.planGrid}>
        <article>
          <span>Básico</span>
          <strong>30 dias</strong>
          <p>Proteção vinculada ao atendimento de origem.</p>
        </article>
        <article>
          <span>Intermediário</span>
          <strong>90 dias</strong>
          <p>Vigência ampliada conforme contratação real.</p>
        </article>
        <article className={styles.featuredPlan}>
          <span>Completo</span>
          <strong>180 dias</strong>
          <p>Destaque visual recomendado para atendimentos G4/G5.</p>
        </article>
      </div>
    </section>
  );
}
