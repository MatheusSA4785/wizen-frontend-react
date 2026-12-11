/**
 * Implementa o hook useContextualActions, encapsulando estado e ciclo de vida associados ao fluxo de Contextual Actions.
 *
 * @remarks
 * Contratos principais: `useContextualActions`. Integrações de biblioteca: `react`.
 */
import { useCallback, useEffect, useReducer } from "react";
import type {
  ActionAvailability,
  ActionMapResponse,
  ContextualAction,
} from "../types/homePanel.types";
import {
  actionAllowed,
  contextualActionsInitialState,
  contextualActionsReducer,
} from "./contextualActionsState";

export function useContextualActions(
  loader: () => Promise<ActionMapResponse>,
  enabled = true,
) {
  const [state, dispatch] = useReducer(
    contextualActionsReducer,
    contextualActionsInitialState,
  );

  useEffect(() => {
    if (!enabled) {
      dispatch({ type: "disabled" });
      return;
    }

    let active = true;
    dispatch({ type: "loading" });
    void loader()
      .then((result) => {
        if (active) dispatch({ type: "loaded", actions: result.actions ?? {} });
      })
      .catch((cause: unknown) => {
        if (!active) return;
        dispatch({
          type: "failed",
          error:
            cause instanceof Error
              ? cause.message
              : "Não foi possível verificar as ações disponíveis.",
        });
      });

    return () => {
      active = false;
    };
  }, [enabled, loader, state.revision]);

  const reload = useCallback(() => dispatch({ type: "reload" }), []);
  const isAllowed = useCallback(
    (action: ContextualAction) => actionAllowed(state.actions, action),
    [state.actions],
  );
  const availabilityOf = useCallback(
    (action: ContextualAction): ActionAvailability | undefined =>
      state.actions[action],
    [state.actions],
  );

  return {
    actions: state.actions,
    loading: state.loading,
    error: state.error,
    reload,
    isAllowed,
    availabilityOf,
  };
}
