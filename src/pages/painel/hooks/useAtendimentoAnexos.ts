/**
 * Implementa o hook useAtendimentoAnexos, encapsulando estado e ciclo de vida associados ao fluxo de Atendimento Anexos.
 *
 * @remarks
 * Contratos principais: `useAtendimentoAnexos`. Integrações de biblioteca: `react`.
 */
import { useCallback, useEffect, useState } from "react";
import { listarAnexos } from "../services/atendimento.service";
import type { AnexoAtendimento } from "../types/homePanel.types";

type EstadoAnexos = {
  chave: string | null;
  anexos: AnexoAtendimento[];
  total: number;
  erro: string | null;
};
const ESTADO_INICIAL: EstadoAnexos = {
  chave: null,
  anexos: [],
  total: 0,
  erro: null,
};

export function useAtendimentoAnexos(
  atendimentoId: number | null,
  enabled = true,
) {
  const [estado, setEstado] = useState<EstadoAnexos>(ESTADO_INICIAL);
  const [versao, setVersao] = useState(0);
  const recarregar = useCallback(() => setVersao((valor) => valor + 1), []);
  const chaveAtual =
    atendimentoId === null || !enabled ? null : `${atendimentoId}:${versao}`;

  useEffect(() => {
    if (atendimentoId === null || !enabled) return;
    let ativo = true;
    const chave = `${atendimentoId}:${versao}`;
    void listarAnexos(atendimentoId)
      .then((pagina) => {
        if (!ativo) return;
        setEstado({
          chave,
          anexos: pagina.content,
          total: pagina.content.length,
          erro: null,
        });
      })
      .catch((erro: unknown) => {
        if (!ativo) return;
        setEstado({
          chave,
          anexos: [],
          total: 0,
          erro:
            erro instanceof Error
              ? erro.message
              : "Falha ao carregar anexos do atendimento.",
        });
      });
    return () => {
      ativo = false;
    };
  }, [atendimentoId, enabled, versao]);

  if (atendimentoId === null || !enabled) {
    return { anexos: [], total: 0, loading: false, erro: null, recarregar };
  }
  const carregado = estado.chave === chaveAtual;
  return {
    anexos: carregado ? estado.anexos : [],
    total: carregado ? estado.total : 0,
    loading: !carregado,
    erro: carregado ? estado.erro : null,
    recarregar,
  };
}
