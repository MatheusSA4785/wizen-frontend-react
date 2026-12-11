/** Export default: `FormPage`, principal contrato consumível deste módulo. */
/**
 * Coordena sessão, estado, validação e envio do formulário de criação de atendimento.
 *
 * @remarks
 * Contratos principais: `FormPage`. Integrações de biblioteca: `react`, `react-router-dom`. Efeitos observáveis: processamento de arquivos/FormData, navegação de rota.
 */
import type { FormEvent, ReactElement } from "react";
import { useNavigate } from "react-router-dom";

import { useToast } from "../../components/toast/use-toast";

import { ROTAS_FORM } from "./constants/formPage.constants";
import { useAtendimentoForm } from "./hooks/useAtendimentoForm";
import { useFormSession } from "./hooks/useFormSession";
import { AtendimentoApiError } from "./services/atendimentoForm.service";
import { cpfValido } from "./utils/formPage.utils";
import AtendimentoForm from "./widgets/AtendimentoForm";
import FormLoading from "./widgets/FormLoading";
import FormShell from "./widgets/FormShell";

export default function FormPage(): ReactElement {
  const navigate = useNavigate();
  const toast = useToast();
  const { checking, perfil } = useFormSession();

  const {
    form,
    arquivos,
    enviando,
    alterarCampo,
    adicionarArquivos,
    removerArquivo,
    enviar,
  } = useAtendimentoForm();

  function selecionarArquivos(novos: File[]): void {
    const resultado = adicionarArquivos(novos);

    if (resultado.rejeitados.length > 0) {
      toast.warning(resultado.rejeitados[0], undefined, 2200);
    }
  }

  async function enviarFormulario(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    if (enviando) return;

    if (!cpfValido(form.cpf)) {
      toast.warning("Informe um CPF válido.", undefined, 1500);
      return;
    }

    if (arquivos.length === 0) {
      toast.warning("Adicione ao menos uma foto ou vídeo do problema.", undefined, 1800);
      return;
    }

    try {
      const atendimento = await enviar();

      toast.success(
        `Atendimento AT-${atendimento.id} criado com sucesso.`,
        undefined,
        1500,
      );

      navigate(ROTAS_FORM.painel, {
        replace: true,
        state: { atendimentoCriadoId: atendimento.id },
      });
    } catch (erro: unknown) {
      if (
        erro instanceof AtendimentoApiError &&
        (erro.status === 401 || erro.status === 403)
      ) {
        toast.warning("Sua sessão expirou. Faça login novamente.", undefined, 1500);
        navigate(ROTAS_FORM.login, { replace: true });
        return;
      }

      toast.warning(
        erro instanceof Error
          ? erro.message
          : "Não foi possível enviar o atendimento.",
        undefined,
        2000,
      );
    }
  }

  if (checking || !perfil) {
    return <FormLoading />;
  }

  return (
    <FormShell>
      <AtendimentoForm
        perfil={perfil}
        form={form}
        arquivos={arquivos}
        enviando={enviando}
        onCampo={alterarCampo}
        onSelecionarArquivos={selecionarArquivos}
        onRemoverArquivo={removerArquivo}
        onSubmit={enviarFormulario}
        onVoltar={() => navigate(ROTAS_FORM.painel)}
      />
    </FormShell>
  );
}
