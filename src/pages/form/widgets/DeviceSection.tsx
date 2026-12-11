/** Export default: `DeviceSection`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel DeviceSection, responsável pela interface e interação do domínio Device Section.
 *
 * @remarks
 * Contratos principais: `DeviceSection`.
 */
import { SelectField, TextField } from "../../../design-system";
import { TIPOS_APARELHO } from "../constants/formPage.constants";
import type { CampoFormulario, FormularioAtendimento } from "../types/formPage.types";
import styles from "../formPage.module.css";

type Props = { form: FormularioAtendimento; disabled: boolean; onChange: (campo: CampoFormulario, valor: string) => void };

export default function DeviceSection({ form, disabled, onChange }: Props) {
  return (
    <fieldset className={styles.group} disabled={disabled}>
      <legend>Detalhes do equipamento</legend>
      <div className={styles.deviceGrid}>
        <SelectField label="Tipo de aparelho" name="tipoAparelho" value={form.tipoAparelho} onValueChange={(value) => onChange("tipoAparelho", value)} required>
          <option value="" disabled>Selecione o aparelho</option>
          {TIPOS_APARELHO.map((tipo) => <option key={tipo.valor} value={tipo.valor}>{tipo.rotulo}</option>)}
        </SelectField>
        <TextField label="Número de série" name="numeroDeSerie" value={form.numeroDeSerie} onValueChange={(value) => onChange("numeroDeSerie", value)} placeholder="Opcional" maxLength={255} />
      </div>
    </fieldset>
  );
}
