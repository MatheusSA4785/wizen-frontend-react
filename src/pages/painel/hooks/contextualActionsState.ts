/**
 * Define contratos, funções ou utilidades TypeScript associados a contextual Actions State.
 *
 * @remarks
 * Contratos principais: `ContextualActionsEvent`, `ContextualActionsState`, `actionAllowed`, `contextualActionsInitialState`, `contextualActionsReducer`.
 */
import type {
  ActionMapResponse,
  ContextualAction,
} from "../types/homePanel.types";

export type ContextualActionsState = {
  actions: ActionMapResponse["actions"];
  loading: boolean;
  error: string | null;
  revision: number;
};

export type ContextualActionsEvent =
  | { type: "loading" }
  | { type: "loaded"; actions: ActionMapResponse["actions"] }
  | { type: "failed"; error: string }
  | { type: "disabled" }
  | { type: "reload" };

export const contextualActionsInitialState: ContextualActionsState = {
  actions: {},
  loading: false,
  error: null,
  revision: 0,
};

export function contextualActionsReducer(
  state: ContextualActionsState,
  event: ContextualActionsEvent,
): ContextualActionsState {
  switch (event.type) {
    case "loading":
      return { ...state, actions: {}, loading: true, error: null };
    case "loaded":
      return { ...state, actions: event.actions, loading: false, error: null };
    case "failed":
      return { ...state, actions: {}, loading: false, error: event.error };
    case "disabled":
      return { ...state, actions: {}, loading: false, error: null };
    case "reload":
      return {
        ...state,
        actions: {},
        loading: state.loading,
        error: null,
        revision: state.revision + 1,
      };
  }
}

export function actionAllowed(
  actions: ActionMapResponse["actions"],
  action: ContextualAction,
): boolean {
  return actions[action]?.allowed === true;
}
