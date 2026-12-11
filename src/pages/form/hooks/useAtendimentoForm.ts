/**
 * Implementa o hook useAtendimentoForm, encapsulando estado e ciclo de vida associados ao fluxo de Atendimento Form.
 *
 * @remarks
 * Contratos principais: `useAtendimentoForm`. Integrações de biblioteca: `react`. Efeitos observáveis: processamento de arquivos/FormData.
 */
import { useCallback, useState } from "react";

import { FORM_INICIAL } from "../constants/formPage.constants";
import { criarAtendimento } from "../services/atendimentoForm.service";
import type {
  AtendimentoCriado,
  CampoFormulario,
  FormularioAtendimento,
  ResultadoSelecaoArquivos,
} from "../types/formPage.types";
import {
  formatarCpf,
  selecionarArquivosValidos,
} from "../utils/formPage.utils";

export function useAtendimentoForm() {
  const [form, setForm] = useState<FormularioAtendimento>(FORM_INICIAL);
  const [arquivos, setArquivos] = useState<File[]>([]);
  const [enviando, setEnviando] = useState(false);

  const alterarCampo = useCallback(
    (campo: CampoFormulario, valor: string): void => {
      const valorFinal = campo === "cpf" ? formatarCpf(valor) : valor;

      setForm((anterior) => ({
        ...anterior,
        [campo]: valorFinal,
      }));
    },
    [],
  );

  const adicionarArquivos = useCallback(
    (novos: File[]): ResultadoSelecaoArquivos => {
      const resultado = selecionarArquivosValidos(arquivos, novos);
      setArquivos(resultado.arquivos);
      return resultado;
    },
    [arquivos],
  );

  const removerArquivo = useCallback((indice: number): void => {
    setArquivos((atuais) => atuais.filter((_, atual) => atual !== indice));
  }, []);

  const enviar = useCallback(async (): Promise<AtendimentoCriado> => {
    if (enviando) {
      throw new Error("O atendimento já está sendo enviado.");
    }

    setEnviando(true);

    try {
      return await criarAtendimento(form, arquivos);
    } finally {
      setEnviando(false);
    }
  }, [arquivos, enviando, form]);

  return {
    form,
    arquivos,
    enviando,
    alterarCampo,
    adicionarArquivos,
    removerArquivo,
    enviar,
  };
}
