/**
 * Modais de apresentação para criação e recusa de orçamento em `FinancialCard`.
 */
import { Button, Modal, TextareaField, TextField } from "../../../../design-system";
import styles from "../financial.module.css";

export type BudgetDraftForm = {
  valor: string;
  validade: string;
  descricao: string;
  observacao: string;
};

type Props = {
  modal: "create" | "reject" | null;
  atendimentoId: number;
  busy: boolean;
  form: BudgetDraftForm;
  validityBounds: { min: string; max: string };
  invalidValidity: boolean;
  canSaveDraft: boolean;
  motivo: string;
  canSubmitReject: boolean;
  onClose: () => void;
  onFormChange: (updater: (current: BudgetDraftForm) => BudgetDraftForm) => void;
  onSaveDraft: () => void;
  onMotivoChange: (value: string) => void;
  onSubmitReject: () => void;
};

export function FinancialModals({
  modal,
  atendimentoId,
  busy,
  form,
  validityBounds,
  invalidValidity,
  canSaveDraft,
  motivo,
  canSubmitReject,
  onClose,
  onFormChange,
  onSaveDraft,
  onMotivoChange,
  onSubmitReject,
}: Props) {
  return (
    <>
      <Modal
        open={modal === "create"}
        onClose={() => {
          if (!busy) onClose();
        }}
        title="Novo orçamento"
        description={`Atendimento #${atendimentoId}. O Técnico prepara o rascunho; a publicação comercial continua separada.`}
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
              disabled={!canSaveDraft}
              onClick={onSaveDraft}
            >
              Salvar rascunho
            </Button>
          </>
        }
      >
        <div className={styles.budgetForm}>
          <TextField
            className={styles.budgetValueField}
            label="Valor (R$)"
            required
            inputMode="decimal"
            value={form.valor}
            onValueChange={(value) =>
              onFormChange((current) => ({ ...current, valor: value }))
            }
          />
          <TextField
            className={styles.budgetValidityField}
            label="Validade"
            type="datetime-local"
            min={validityBounds.min}
            max={validityBounds.max}
            step={60}
            value={form.validade}
            error={
              invalidValidity
                ? "Escolha uma data futura de até 365 dias."
                : undefined
            }
            helpText="Opcional. Se informada, deve estar entre agora e 365 dias."
            onValueChange={(value) =>
              onFormChange((current) => ({ ...current, validade: value }))
            }
          />
          <TextareaField
            className={styles.budgetDescriptionField}
            label="Descrição"
            maxLength={5000}
            required
            value={form.descricao}
            onValueChange={(value) =>
              onFormChange((current) => ({ ...current, descricao: value }))
            }
          />
          <TextareaField
            className={styles.budgetNotesField}
            label="Observação interna"
            maxLength={5000}
            value={form.observacao}
            onValueChange={(value) =>
              onFormChange((current) => ({ ...current, observacao: value }))
            }
          />
        </div>
      </Modal>

      <Modal
        open={modal === "reject"}
        onClose={() => {
          if (!busy) onClose();
        }}
        title="Recusar orçamento"
        description="A versão publicada será mantida no histórico e não poderá ser aprovada depois da recusa."
        closeOnEscape={!busy}
        footer={
          <>
            <Button variant="secondary" onClick={onClose} disabled={busy}>
              Voltar
            </Button>
            <Button
              variant="danger"
              loading={busy}
              disabled={!canSubmitReject}
              onClick={onSubmitReject}
            >
              Recusar orçamento
            </Button>
          </>
        }
      >
        <TextareaField
          label="Motivo da recusa"
          maxLength={5000}
          value={motivo}
          onValueChange={onMotivoChange}
          required
        />
      </Modal>
    </>
  );
}
