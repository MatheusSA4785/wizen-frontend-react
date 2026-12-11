/** Export default: `ProblemSection`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel ProblemSection, responsável pela interface e interação do domínio Problem Section.
 *
 * @remarks
 * Contratos principais: `ProblemSection`.
 */
import { TextareaField, TextField } from "../../../design-system";
import type { CampoFormulario, FormularioAtendimento } from "../types/formPage.types";
import styles from "../formPage.module.css";

type Props = { form: FormularioAtendimento; disabled: boolean; onChange: (campo: CampoFormulario, valor: string) => void };

export default function ProblemSection({ form, disabled, onChange }: Props) {
  return (
    <fieldset className={styles.group} disabled={disabled}>
      <legend>Problema apresentado</legend>
      <TextField label="Título do problema" name="tituloProblema" value={form.tituloProblema} onValueChange={(value) => onChange("tituloProblema", value)} placeholder="Resuma o problema" maxLength={255} required />
      <TextareaField label="Descrição detalhada" name="descricaoProblema" value={form.descricaoProblema} onValueChange={(value) => onChange("descricaoProblema", value)} placeholder="Descreva como ocorreu o problema e o comportamento do equipamento." maxLength={255} required helpText={`${form.descricaoProblema.length}/255`} />
    </fieldset>
  );
}
