/** Export default: `PersonalInfoSection`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel PersonalInfoSection, responsável pela interface e interação do domínio Personal Info Section.
 *
 * @remarks
 * Contratos principais: `PersonalInfoSection`.
 */
import { TextField } from "../../../design-system";
import type { CampoFormulario, FormularioAtendimento, PerfilSessao } from "../types/formPage.types";
import styles from "../formPage.module.css";

type Props = { form: FormularioAtendimento; perfil: PerfilSessao; disabled: boolean; onChange: (campo: CampoFormulario, valor: string) => void };

export default function PersonalInfoSection({ form, perfil, disabled, onChange }: Props) {
  return (
    <fieldset className={styles.group} disabled={disabled}>
      <legend>Informações pessoais</legend>
      <div className={styles.personalGrid}>
        <TextField label="Nome completo" name="nomeCompleto" value={form.nomeCompleto} onValueChange={(value) => onChange("nomeCompleto", value)} placeholder={perfil.nomeCompleto || "Nome completo"} autoComplete="name" minLength={3} maxLength={255} required />
        <TextField label="CPF" name="cpf" value={form.cpf} onValueChange={(value) => onChange("cpf", value)} placeholder="000.000.000-00" inputMode="numeric" autoComplete="off" maxLength={14} title="Informe o CPF no formato 000.000.000-00" required />
      </div>
      <div className={styles.sessionHint}><span>Conta autenticada</span><strong>{perfil.email}</strong></div>
    </fieldset>
  );
}
