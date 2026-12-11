/** Export default: `RegisterPage`, principal contrato consumível deste módulo. */
/**
 * Implementa a etapa de autenticação RegisterPage, incluindo estado de formulário, validações e integração com o serviço de autenticação quando aplicável.
 *
 * @remarks
 * Contratos principais: `RegisterPage`. Integrações de biblioteca: `react`.
 */
import { useState } from "react";
import { Button, EmailField, Heading, PasswordField, TextField } from "../../design-system";
import { useToast } from "../../components/toast/use-toast";
import { ApiHttpError } from "../../services/apiClient";
import { register } from "../../services/auth.service";
import styles from "./formulario.module.css";

type Props = { onSwitchToLogin: () => void };

export default function RegisterPage({ onSwitchToLogin }: Props) {
  const [form, setForm] = useState({ nomeCompleto: "", email: "", password: "", repeatPassword: "" });
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const toast = useToast();

  function change(name: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: "" }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const clean = { ...form, nomeCompleto: form.nomeCompleto.trim(), email: form.email.trim() };
    if (!clean.nomeCompleto || !clean.email || !clean.password || !clean.repeatPassword) return setGlobalError("Preencha todos os campos.");
    if (clean.password !== clean.repeatPassword) return setFieldErrors({ repeatPassword: "As senhas não coincidem." });
    setLoading(true);
    setGlobalError(null);
    setFieldErrors({});
    try {
      await register(clean);
      toast.success("Cadastro concluído. Entre com sua nova conta.");
      onSwitchToLogin();
    } catch (error) {
      if (error instanceof ApiHttpError) {
        const body = error.payload as { data?: Record<string, unknown> } | undefined;
        const fields: Record<string, string> = {};
        if (body?.data && typeof body.data === "object") Object.entries(body.data).forEach(([key, value]) => { if (typeof value === "string") fields[key] = value; });
        setFieldErrors(fields);
        setGlobalError(error.status === 429 ? "Muitas tentativas. Aguarde e tente novamente." : error.message);
      } else setGlobalError("Não foi possível concluir o cadastro.");
    } finally { setLoading(false); }
  }

  return (
    <form className={styles.entries} onSubmit={submit} noValidate>
      <div className={styles.formHeader}>
        <span>NOVA CONTA</span>
        <Heading level={2}>Cadastrar-se</Heading>
        <p>O cadastro público cria exclusivamente um perfil de Cliente.</p>
      </div>
      {globalError ? <div className={styles.globalError} role="alert">{globalError}</div> : null}
      <TextField label="Nome completo" value={form.nomeCompleto} autoComplete="name" error={fieldErrors.nomeCompleto} onValueChange={(value) => change("nomeCompleto", value)} />
      <EmailField label="E-mail" value={form.email} autoComplete="email" autoCapitalize="none" error={fieldErrors.email} onValueChange={(value) => change("email", value)} />
      {(["password", "repeatPassword"] as const).map((name) => (
        <PasswordField
          key={name}
          label={name === "password" ? "Senha" : "Repetir senha"}
          value={form[name]}
          autoComplete="new-password"
          error={fieldErrors[name]}
          onValueChange={(value) => change(name, value)}
        />
      ))}
      <Button type="submit" variant="primary" className={styles.button} loading={loading} loadingLabel="Cadastrando…">Cadastrar</Button>
      <Button type="button" variant="ghost" className={styles.buttonSecondary} onClick={onSwitchToLogin} disabled={loading}>Voltar para login</Button>
    </form>
  );
}
