/** Export default: `NewAtendimentoPanel`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel NewAtendimentoPanel, responsável pela interface e interação do domínio New Atendimento Panel.
 *
 * @remarks
 * Contratos principais: `NewAtendimentoPanel`. Integrações de biblioteca: `react`. Efeitos observáveis: processamento de arquivos/FormData.
 */
import { useEffect, type FormEvent } from "react";
import { useToast } from "../../../components/toast/use-toast";
import { useAtendimentoForm } from "../../form/hooks/useAtendimentoForm";
import { AtendimentoApiError } from "../../form/services/atendimentoForm.service";
import { cpfValido } from "../../form/utils/formPage.utils";
import AtendimentoForm from "../../form/widgets/AtendimentoForm";
import { usePermissions } from "../permissions/usePermissions";
import { PERMISSOES } from "../permissions/permission.types";
import type { PerfilSessao } from "../types/homePanel.types";
import styles from "./accountPrivacy.module.css";
import sharedStyles from "./shared.module.css";

type Props = {
  perfil: PerfilSessao;
  onDone: (id: number) => void;
  onBack: () => void;
};
export default function NewAtendimentoPanel({ perfil, onDone, onBack }: Props) {
  const { can, ready } = usePermissions([PERMISSOES.CREATE_ATENDIMENTO]);
  const canCreate = can(PERMISSOES.CREATE_ATENDIMENTO);
  const toast = useToast();
  const {
    form,
    arquivos,
    enviando,
    alterarCampo,
    adicionarArquivos,
    removerArquivo,
    enviar,
  } = useAtendimentoForm();
  useEffect(() => {
    if (!form.nomeCompleto && perfil.nomeCompleto)
      alterarCampo("nomeCompleto", perfil.nomeCompleto);
  }, [alterarCampo, form.nomeCompleto, perfil.nomeCompleto]);
  function selecionar(novos: File[]) {
    const r = adicionarArquivos(novos);
    if (r.rejeitados[0]) toast.warning(r.rejeitados[0], undefined, 2600);
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (enviando || !canCreate) return;
    if (!cpfValido(form.cpf)) {
      toast.warning("Informe um CPF válido.");
      return;
    }
    if (arquivos.length === 0) {
      toast.warning("Adicione ao menos uma foto ou vídeo do problema.");
      return;
    }
    try {
      const result = await enviar();
      toast.success(
        `Atendimento AT-${String(result.id).padStart(4, "0")} criado com sucesso.`,
      );
      onDone(result.id);
    } catch (error) {
      const message =
        error instanceof AtendimentoApiError
          ? error.message
          : error instanceof Error
            ? error.message
            : "Não foi possível criar o atendimento.";
      toast.warning(message, undefined, 3000);
    }
  }
  if (!ready || !canCreate) return null;

  return (
    <section className={styles.newAtendimentoShell}>
      <div className={sharedStyles.inlineNotice}>
        Você está no ambiente autenticado. Gravidade e estado serão definidos
        pela equipe após a análise inicial.
      </div>
      <AtendimentoForm
        perfil={perfil}
        form={form}
        arquivos={arquivos}
        enviando={enviando}
        embedded
        onCampo={alterarCampo}
        onSelecionarArquivos={selecionar}
        onRemoverArquivo={removerArquivo}
        onSubmit={submit}
        onVoltar={onBack}
      />
    </section>
  );
}
