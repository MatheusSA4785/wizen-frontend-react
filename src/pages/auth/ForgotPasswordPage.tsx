/** Export default: `ForgotPasswordPage`, principal contrato consumível deste módulo. */
/**
 * Implementa a etapa de autenticação ForgotPasswordPage, incluindo estado de formulário, validações e integração com o serviço de autenticação quando aplicável.
 *
 * @remarks
 * Contratos principais: `ForgotPasswordPage`. Integrações de biblioteca: `react`.
 */
import { useState } from "react";
import { Button, EmailField, Heading } from "../../design-system";
import { useToast } from "../../components/toast/use-toast";
import { ApiHttpError } from "../../services/apiClient";
import { requestPasswordRecovery } from "../../services/auth.service";
import styles from "./formulario.module.css";

type Props = { onBack: () => void };

export default function ForgotPasswordPage({ onBack }: Props) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const toast = useToast();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    if (!email.trim()) {
      setMessage("Informe o e-mail usado na sua conta.");
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      await requestPasswordRecovery(email.trim());
      const text = "Se a conta estiver disponível para recuperação, você receberá uma mensagem com as próximas instruções.";
      setMessage(text);
      toast.success("Solicitação registrada.");
    } catch (error) {
      setMessage(error instanceof ApiHttpError ? error.message : "Não foi possível registrar a solicitação agora.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={styles.entries} onSubmit={submit} noValidate>
      <div className={styles.formHeader}>
        <span>RECUPERAR ACESSO</span>
        <Heading level={2}>Esqueci minha senha</Heading>
        <p>Informe seu e-mail. Por segurança, a resposta será a mesma mesmo quando a conta não puder ser localizada.</p>
      </div>
      {message ? <div className={styles.infoNotice} role="status">{message}</div> : null}
      <EmailField id="forgot-email" label="E-mail" value={email} autoComplete="email" autoCapitalize="none" onValueChange={setEmail} />
      <Button type="submit" variant="primary" className={styles.button} loading={loading} loadingLabel="Enviando…">Enviar instruções</Button>
      <Button type="button" variant="ghost" className={styles.buttonSecondary} onClick={onBack} disabled={loading}>Voltar para entrar</Button>
    </form>
  );
}
