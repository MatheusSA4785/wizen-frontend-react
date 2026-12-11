/** Export default: `PasswordChangePage`, principal contrato consumível deste módulo. */
/**
 * Implementa a etapa de autenticação PasswordChangePage, incluindo estado de formulário, validações e integração com o serviço de autenticação quando aplicável.
 *
 * @remarks
 * Contratos principais: `PasswordChangePage`. Integrações de biblioteca: `react`.
 */
import { useState } from "react";
import { Button, Heading, PasswordField } from "../../design-system";
import { ApiHttpError } from "../../services/apiClient";
import { changePassword, type PerfilSessaoGlobal } from "../../services/auth.service";
import styles from "./formulario.module.css";

type Props = { perfil: PerfilSessaoGlobal | null; onSuccess: () => void | Promise<void> };

export default function PasswordChangePage({ perfil, onSuccess }: Props) {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", repeatPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    if (!form.currentPassword || !form.newPassword || !form.repeatPassword) return setError("Preencha os três campos de senha.");
    if (form.newPassword !== form.repeatPassword) return setError("A confirmação da nova senha não coincide.");
    setLoading(true);
    setError(null);
    try {
      await changePassword(form);
      await onSuccess();
    } catch (e) {
      setError(e instanceof ApiHttpError ? e.message : "Não foi possível alterar a senha.");
    } finally {
      setLoading(false);
    }
  }

  const fields: Array<[keyof typeof form, string, string]> = [
    ["currentPassword", "Senha atual/temporária", "current-password"],
    ["newPassword", "Nova senha", "new-password"],
    ["repeatPassword", "Confirmar nova senha", "new-password"],
  ];

  return (
    <form className={styles.entries} onSubmit={submit}>
      <div className={styles.formHeader}>
        <span>CREDENCIAL TEMPORÁRIA</span>
        <Heading level={2}>Defina uma nova senha</Heading>
        <p>{perfil?.nomeCompleto ? `${perfil.nomeCompleto}, ` : ""}sua credencial temporária precisa ser substituída antes de acessar o painel.</p>
      </div>
      <div className={styles.infoNotice}>Esta etapa é obrigatória e não pode ser ignorada.</div>
      {error ? <div className={styles.globalError} role="alert">{error}</div> : null}
      {fields.map(([name, label, autoComplete]) => (
        <PasswordField
          key={name}
          label={label}
          value={form[name]}
          autoComplete={autoComplete}
          onValueChange={(value) => setForm((current) => ({ ...current, [name]: value }))}
        />
      ))}
      <Button type="submit" variant="primary" className={styles.button} loading={loading} loadingLabel="Alterando…">Confirmar nova senha</Button>
    </form>
  );
}
