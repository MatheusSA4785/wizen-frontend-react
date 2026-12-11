/**
 * Implementa o hook usePanelEntryRefresh, encapsulando estado e ciclo de vida associados ao fluxo de Panel Entry Refresh.
 *
 * @remarks
 * Contratos principais: `usePanelEntryRefresh`. Integrações de biblioteca: `react`. Efeitos observáveis: alteração/leitura do DOM, listeners/eventos do navegador.
 */
import { useEffect, useRef } from "react";
import type { SecaoPainel } from "../types/homePanel.types";

type Options = {
  enabled: boolean;
  section: SecaoPainel;
  onRefresh: () => void;
};

/**
 * Atualiza o read model global ao entrar em outra seção e quando a aba volta a
 * ficar visível. O primeiro carregamento fica a cargo de `useAtendimentos`,
 * evitando uma requisição duplicada na montagem inicial do painel.
 */
export function usePanelEntryRefresh({ enabled, section, onRefresh }: Options) {
  const previousSectionRef = useRef<SecaoPainel | null>(null);

  useEffect(() => {
    if (!enabled) return;

    if (previousSectionRef.current === null) {
      previousSectionRef.current = section;
      return;
    }

    if (previousSectionRef.current !== section) {
      previousSectionRef.current = section;
      onRefresh();
    }
  }, [enabled, onRefresh, section]);

  useEffect(() => {
    if (!enabled) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        onRefresh();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [enabled, onRefresh]);
}
