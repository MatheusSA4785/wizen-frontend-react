/**
 * Consulta mapas de ações contextuais disponibilizados para recursos de atendimento, garantia, sinistro ou pagamento.
 *
 * @remarks
 * Contratos principais: `getAtendimentoActions`, `getGarantiaActions`, `getPagamentoActions`, `getSinistroActions`. Efeitos observáveis: requisições HTTP.
 */
import { apiRequest } from "../../../services/apiClient";
import type { ActionMapResponse } from "../types/homePanel.types";
import {
  atendimentoActionsPath,
  garantiaActionsPath,
  pagamentoActionsPath,
  sinistroActionsPath,
} from "./action-availability.contract";

const get = (path: string) =>
  apiRequest<ActionMapResponse>(path, { method: "GET", cache: "no-store" });

export const getAtendimentoActions = (id: number) =>
  get(atendimentoActionsPath(id));
export const getGarantiaActions = (id: number) => get(garantiaActionsPath(id));
export const getSinistroActions = (id: number) => get(sinistroActionsPath(id));
export const getPagamentoActions = (id: number) =>
  get(pagamentoActionsPath(id));
