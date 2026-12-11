/**
 * Implementa o hook useAtendimentoDetalhe, encapsulando estado e ciclo de vida associados ao fluxo de Atendimento Detalhe.
 *
 * @remarks
 * Contratos principais: `useAtendimentoDetalhe`. Integrações de biblioteca: `react`.
 */
import { useCallback, useEffect, useState } from "react";
import {
  obterDetalhe,
  obterFila,
  obterHistorico,
} from "../services/atendimento.service";
import type {
  Atendimento,
  FilaAtendimento,
  HistoricoEvento,
} from "../types/homePanel.types";

type State = {
  chave: string | null;
  atendimento: Atendimento | null;
  fila: FilaAtendimento | null;
  historico: HistoricoEvento[];
  erro: string | null;
};
const INITIAL: State = {
  chave: null,
  atendimento: null,
  fila: null,
  historico: [],
  erro: null,
};
export function useAtendimentoDetalhe(id: number | null) {
  const [state, setState] = useState<State>(INITIAL);
  const [version, setVersion] = useState(0);
  const recarregar = useCallback(() => setVersion((v) => v + 1), []);
  const aplicarAtendimento = useCallback(
    (a: Atendimento) => setState((s) => ({ ...s, atendimento: a, erro: null })),
    [],
  );
  const key = id === null ? null : `${id}:${version}`;
  useEffect(() => {
    if (id === null) return;
    let active = true;
    const current = `${id}:${version}`;
    void Promise.allSettled([
      obterDetalhe(id),
      obterFila(id),
      obterHistorico(id),
    ]).then((results) => {
      if (!active) return;
      const [det, fila, hist] = results;
      if (det.status === "rejected") {
        setState({
          chave: current,
          atendimento: null,
          fila: null,
          historico: [],
          erro:
            det.reason instanceof Error
              ? det.reason.message
              : "Falha ao carregar detalhe.",
        });
        return;
      }
      setState({
        chave: current,
        atendimento: det.value,
        fila: fila.status === "fulfilled" ? fila.value : null,
        historico: hist.status === "fulfilled" ? hist.value : [],
        erro: null,
      });
    });
    return () => {
      active = false;
    };
  }, [id, version]);
  if (id === null)
    return {
      atendimento: null,
      fila: null,
      historico: [],
      loading: false,
      erro: null,
      recarregar,
      aplicarAtendimento,
    };
  const loaded = state.chave === key;
  return {
    atendimento: loaded ? state.atendimento : null,
    fila: loaded ? state.fila : null,
    historico: loaded ? state.historico : [],
    loading: !loaded,
    erro: loaded ? state.erro : null,
    recarregar,
    aplicarAtendimento,
  };
}
