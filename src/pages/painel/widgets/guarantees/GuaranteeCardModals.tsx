/**
 * Modais de apresentação para ofertar garantia paga e conceder garantia de cortesia.
 */
import {
  Button,
  Modal,
  SelectField,
  TextareaField,
  TextField,
} from "../../../../design-system";
import type { PlanoGarantia } from "../../types/homePanel.types";
import styles from "../guarantees.module.css";
import sharedStyles from "../shared.module.css";

const WARRANTY_DAYS: Record<PlanoGarantia, number> = {
  BASICO: 30,
  INTERMEDIARIO: 90,
  COMPLETO: 180,
};

export type OfferFormState = {
  plano: PlanoGarantia;
  valor: string;
  validadeDias: string;
  observacao: string;
};

export type CourtesyFormState = {
  plano: PlanoGarantia;
  observacao: string;
};

type Props = {
  atendimentoId: number;
  modal: "offer" | "courtesy" | null;
  busy: boolean;
  offer: OfferFormState;
  courtesy: CourtesyFormState;
  validOfferDays: boolean;
  canCreateOffer: boolean;
  onClose: () => void;
  onOfferChange: (updater: (current: OfferFormState) => OfferFormState) => void;
  onCourtesyChange: (
    updater: (current: CourtesyFormState) => CourtesyFormState,
  ) => void;
  onSubmitOffer: () => void;
  onSubmitCourtesy: () => void;
};

export function GuaranteeCardModals({
  atendimentoId,
  modal,
  busy,
  offer,
  courtesy,
  validOfferDays,
  canCreateOffer,
  onClose,
  onOfferChange,
  onCourtesyChange,
  onSubmitOffer,
  onSubmitCourtesy,
}: Props) {
  return (
    <>
      <Modal
        open={modal === "offer"}
        onClose={() => {
          if (!busy) onClose();
        }}
        title="Ofertar garantia paga"
        description={`Atendimento #${atendimentoId}. A duração é definida pelo plano; a validade comercial pode ser de 1 a 30 dias.`}
        size="wide"
        closeOnEscape={!busy}
        footer={
          <>
            <Button variant="secondary" onClick={onClose} disabled={busy}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              loading={busy}
              disabled={!canCreateOffer}
              onClick={onSubmitOffer}
            >
              Criar oferta
            </Button>
          </>
        }
      >
        <div className={sharedStyles.actionForm}>
          <SelectField
            label="Plano"
            value={offer.plano}
            onValueChange={(value) =>
              onOfferChange((current) => ({
                ...current,
                plano: value as PlanoGarantia,
              }))
            }
          >
            <option value="BASICO">Básico · {WARRANTY_DAYS.BASICO} dias</option>
            <option value="INTERMEDIARIO">
              Intermediário · {WARRANTY_DAYS.INTERMEDIARIO} dias
            </option>
            <option value="COMPLETO">
              Completo · {WARRANTY_DAYS.COMPLETO} dias
            </option>
          </SelectField>
          <TextField
            label="Valor (R$)"
            inputMode="decimal"
            value={offer.valor}
            onValueChange={(value) =>
              onOfferChange((current) => ({ ...current, valor: value }))
            }
          />
          <TextField
            label="Validade da oferta (dias)"
            type="number"
            inputMode="numeric"
            min={1}
            max={30}
            value={offer.validadeDias}
            onValueChange={(value) =>
              onOfferChange((current) => ({ ...current, validadeDias: value }))
            }
            helpText="De 1 a 30 dias. O padrão é 7 dias."
            error={
              offer.validadeDias && !validOfferDays
                ? "Informe um valor entre 1 e 30 dias."
                : undefined
            }
          />
          <TextareaField
            className={styles.formFieldFull}
            label="Observação"
            maxLength={2000}
            value={offer.observacao}
            onValueChange={(value) =>
              onOfferChange((current) => ({ ...current, observacao: value }))
            }
          />
        </div>
      </Modal>

      <Modal
        open={modal === "courtesy"}
        onClose={() => {
          if (!busy) onClose();
        }}
        title="Conceder garantia de cortesia"
        description="A duração da garantia é definida pelo plano selecionado."
        closeOnEscape={!busy}
        footer={
          <>
            <Button variant="secondary" onClick={onClose} disabled={busy}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              loading={busy}
              disabled={!courtesy.observacao.trim()}
              onClick={onSubmitCourtesy}
            >
              Conceder cortesia
            </Button>
          </>
        }
      >
        <div className={sharedStyles.actionForm}>
          <SelectField
            label="Plano"
            value={courtesy.plano}
            onValueChange={(value) =>
              onCourtesyChange((current) => ({
                ...current,
                plano: value as PlanoGarantia,
              }))
            }
          >
            <option value="BASICO">Básico · {WARRANTY_DAYS.BASICO} dias</option>
            <option value="INTERMEDIARIO">
              Intermediário · {WARRANTY_DAYS.INTERMEDIARIO} dias
            </option>
            <option value="COMPLETO">
              Completo · {WARRANTY_DAYS.COMPLETO} dias
            </option>
          </SelectField>
          <TextareaField
            label="Motivo/observação"
            maxLength={2000}
            value={courtesy.observacao}
            onValueChange={(value) =>
              onCourtesyChange((current) => ({ ...current, observacao: value }))
            }
            required
          />
        </div>
      </Modal>
    </>
  );
}
