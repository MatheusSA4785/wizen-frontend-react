/**
 * Implementa o componente React WizenDialog e coordena sua responsabilidade de interface no fluxo em que é consumido.
 *
 * @remarks
 * Contratos principais: `WizenDialog`, `WizenDialogProps`. Integrações de biblioteca: `react`.
 */
import type { ComponentProps } from "react";
import { Modal } from "./Modal";

export type WizenDialogProps = ComponentProps<typeof Modal>;

/**
 * Fronteira estável do Design System WIZEN para dialogs.
 * Consumidores dependem desta API; uma futura biblioteca headless pode ser
 * adaptada aqui sem vazar sua API para páginas e módulos de domínio.
 */
export function WizenDialog(props: WizenDialogProps) {
  return <Modal {...props} />;
}
