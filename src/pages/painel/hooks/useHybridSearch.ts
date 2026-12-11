/**
 * Implementa o hook useHybridSearch, encapsulando estado e ciclo de vida associados ao fluxo de Hybrid Search.
 *
 * @remarks
 * Contratos principais: `useHybridSearch`. Integrações de biblioteca: `react`. Efeitos observáveis: listeners/eventos do navegador, temporizadores.
 */
import { useCallback, useEffect, useState } from "react";

type HybridSearchState = {
  query: string;
  committedQuery: string;
  setQuery: (value: string) => void;
  clear: () => void;
};

/**
 * Mantém duas versões da pesquisa:
 * - `query`: atualiza imediatamente para filtragem/local UI;
 * - `committedQuery`: atualiza após o debounce para buscas no servidor.
 */
export function useHybridSearch(delayMs = 300): HybridSearchState {
  const [query, setQuery] = useState("");
  const [committedQuery, setCommittedQuery] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setCommittedQuery(query);
    }, delayMs);

    return () => window.clearTimeout(timeoutId);
  }, [delayMs, query]);

  const clear = useCallback(() => {
    setQuery("");
    setCommittedQuery("");
  }, []);

  return {
    query,
    committedQuery,
    setQuery,
    clear,
  };
}
