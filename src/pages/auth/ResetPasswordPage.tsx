/** Export default: `ResetPasswordPage`, principal contrato consumível deste módulo. */
/**
 * Implementa a etapa de autenticação ResetPasswordPage, incluindo estado de formulário, validações e integração com o serviço de autenticação quando aplicável.
 *
 * @remarks
 * Contratos principais: `ResetPasswordPage`. Integrações de biblioteca: `react`.
 */
import { useState } from "react";
import { Button, Heading, PasswordField } from "../../design-system";
import { useToast } from "../../components/toast/use-toast";
import { ApiHttpError } from "../../services/apiClient";
import { resetPassword } from "../../services/auth.service";
import styles from "./formulario.module.css";

type Props = { token: string; onDone: () => void; onBack: () => void };

export default function ResetPasswordPage({ token, onDone, onBack }: Props) {
  const [form, setForm] = useState({ newPassword: "", repeatPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const toast = useToast();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    if (!token) return setError("O link de recuperação está incompleto. Solicite um novo link.");
    if (form.newPassword.length < 8) return setError("A nova senha deve possuir pelo menos 8 caracteres.");
    if (form.newPassword !== form.repeatPassword) return setError("A confirmação da nova senha não coincide.");
    setLoading(true);
    setError(null);
    try {
      await resetPassword({ token, ...form });
      toast.success("Senha redefinida. Entre novamente com a nova senha.");
      onDone();
    } catch (err) {
      setError(err instanceof ApiHttpError ? err.message : "Não foi possível redefinir a senha.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={styles.entries} onSubmit={submit}>
      <div className={styles.formHeader}>
        <span>NOVO ACESSO</span>
        <Heading level={2}>Defina uma nova senha</Heading>
        <p>O link de recuperação pode ser usado uma única vez e possui prazo limitado.</p>
      </div>
      {error ? <div className={styles.globalError} role="alert">{error}</div> : null}
      <PasswordField label="Nova senha" value={form.newPassword} autoComplete="new-password" onValueChange={(value) => setForm((current) => ({ ...current, newPassword: value }))} />
      <PasswordField label="Confirmar nova senha" value={form.repeatPassword} autoComplete="new-password" onValueChange={(value) => setForm((current) => ({ ...current, repeatPassword: value }))} />
      <Button type="submit" variant="primary" className={styles.button} loading={loading} disabled={!token} loadingLabel="Salvando…">Salvar nova senha</Button>
      <Button type="button" variant="ghost" className={styles.buttonSecondary} onClick={onBack}>Voltar para entrar</Button>
    </form>
  );
}
