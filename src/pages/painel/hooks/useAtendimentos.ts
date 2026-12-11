/**
 * Implementa o hook useAtendimentos, encapsulando estado e ciclo de vida associados ao fluxo de Atendimentos.
 *
 * @remarks
 * Contratos principais: `useAtendimentos`. Integrações de biblioteca: `react`.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import {
  listarAtendimentos,
  obterResumo,
} from "../services/atendimento.service";
import type {
  Atendimento,
  FiltroGravidade,
  Pagina,
  ResumoPainel,
} from "../types/homePanel.types";
import { filtroParaApi } from "../utils/homePanel.utils";

const PAGINA_VAZIA: Pagina<Atendimento> = {
  content: [],
  page: 0,
  size: 12,
  hasNext: false,
  nextCursor: null,
};
const RESUMO_VAZIO: ResumoPainel = {
  total: 0,
  ativos: 0,
  fila: 0,
  altaPrioridade: 0,
  aguardandoEntrega: 0,
  concluidos: 0,
  cancelados: 0,
  porGravidade: {},
};

type Options = {
  /** Só consulta dados quando uma permissão de visualização foi confirmada. */
  enabled: boolean;
  /** Filtro global é uma capacidade de leitura, não uma inferência de cargo. */
  allowGravidadeFilter: boolean;
};

export function useAtendimentos({ enabled, allowGravidadeFilter }: Options) {
  const [dados, setDados] = useState<Pagina<Atendimento>>(PAGINA_VAZIA);
  const [resumo, setResumo] = useState<ResumoPainel>(RESUMO_VAZIO);
  const [filtro, setFiltro] = useState<FiltroGravidade>("TODAS");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const cursorsRef = useRef<Array<string | null>>([null]);

  const carregar = useCallback(
    async (index = 0, filtroAtual = filtro) => {
      if (!enabled) return;
      setLoading(true);
      setErro(null);
      try {
        const cursor = cursorsRef.current[index] ?? null;
        const lista = await listarAtendimentos(
          cursor,
          12,
          allowGravidadeFilter ? filtroParaApi(filtroAtual) : null,
        );
        setDados({
          content: lista.items,
          page: index,
          size: lista.size,
          hasNext: lista.hasNext,
          nextCursor: lista.nextCursor,
        });
        setPageIndex(index);
        if (lista.hasNext && lista.nextCursor) {
          cursorsRef.current[index + 1] = lista.nextCursor;
        } else {
          cursorsRef.current = cursorsRef.current.slice(0, index + 1);
        }

        try {
          setResumo(await obterResumo());
        } catch {
          setResumo(RESUMO_VAZIO);
        }
      } catch (e) {
        setErro(
          e instanceof Error
            ? e.message
            : "Não foi possível carregar os atendimentos.",
        );
      } finally {
        setLoading(false);
      }
    },
    [allowGravidadeFilter, enabled, filtro],
  );

  useEffect(() => {
    if (!enabled) return;

    // Reinicia a navegação sem setState síncrono no effect. O próprio
    // carregamento da página 0 atualiza pageIndex quando a resposta chegar.
    cursorsRef.current = [null];
    let active = true;
    void Promise.resolve().then(() => {
      if (active) void carregar(0, filtro);
    });
    return () => {
      active = false;
    };
  }, [carregar, enabled, filtro, refresh]);

  const alterarFiltro = useCallback((novo: FiltroGravidade) => {
    cursorsRef.current = [null];
    setFiltro(novo);
  }, []);
  const atualizar = useCallback(() => setRefresh((v) => v + 1), []);
  const anterior = useCallback(() => {
    if (pageIndex > 0) void carregar(pageIndex - 1);
  }, [carregar, pageIndex]);
  const proxima = useCallback(() => {
    if (dados.hasNext && dados.nextCursor) void carregar(pageIndex + 1);
  }, [carregar, dados.hasNext, dados.nextCursor, pageIndex]);

  return {
    // Quando a capacidade de leitura não está liberada, não exponha estado
    // antigo de uma sessão/checagem anterior para os componentes consumidores.
    dados: enabled ? dados : PAGINA_VAZIA,
    resumo: enabled ? resumo : RESUMO_VAZIO,
    filtro,
    loading: enabled ? loading : false,
    erro: enabled ? erro : null,
    alterarFiltro,
    atualizar,
    anterior,
    proxima,
  };
}
