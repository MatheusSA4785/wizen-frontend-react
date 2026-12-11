/** Export default: `GuaranteeActionDialogs`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel GuaranteeActionDialogs, responsável pela interface e interação do domínio Guarantee Action Dialogs.
 *
 * @remarks
 * Contratos principais: `GuaranteeActionDialogs`.
 */
import { Button, Modal, TextareaField } from "../../../../design-system";
import type {
  Garantia,
  Sinistro,
  SinistroStatus,
} from "../../types/homePanel.types";

type Props = {
  claimModal: Garantia | null;
  claimText: string;
  onClaimTextChange: (value: string) => void;
  decisionModal: Sinistro | null;
  decisionText: string;
  onDecisionTextChange: (value: string) => void;
  busy: number | null;
  onCloseClaim: () => void;
  onCloseDecision: () => void;
  onSubmitClaim: (warranty: Garantia, description: string) => Promise<boolean>;
  onSubmitDecision: (
    claim: Sinistro,
    status: Extract<
      SinistroStatus,
      "APROVADO" | "NAO_CONTEMPLADO_PELA_COBERTURA"
    >,
    justification: string,
  ) => Promise<boolean>;
};

export default function GuaranteeActionDialogs({
  claimModal,
  claimText,
  onClaimTextChange,
  decisionModal,
  decisionText,
  onDecisionTextChange,
  busy,
  onCloseClaim,
  onCloseDecision,
  onSubmitClaim,
  onSubmitDecision,
}: Props) {
  return (
    <>
      {decisionModal ? (
        <Modal
          open
          title="Analisar pedido de cobertura"
          description={`Pedido #${decisionModal.id}`}
          onClose={() => {
            if (busy === null) onCloseDecision();
          }}
          closeOnEscape={busy === null}
          footer={
            <>
              <Button
                variant="secondary"
                disabled={busy !== null}
                onClick={onCloseDecision}
              >
                Cancelar
              </Button>
              <Button
                variant="secondary"
                disabled={!decisionText.trim() || busy !== null}
                onClick={async () => {
                  if (
                    await onSubmitDecision(
                      decisionModal,
                      "NAO_CONTEMPLADO_PELA_COBERTURA",
                      decisionText.trim(),
                    )
                  )
                    onCloseDecision();
                }}
              >
                Não contemplado
              </Button>
              <Button
                variant="primary"
                loading={busy === decisionModal.id}
                disabled={!decisionText.trim()}
                onClick={async () => {
                  if (
                    await onSubmitDecision(
                      decisionModal,
                      "APROVADO",
                      decisionText.trim(),
                    )
                  )
                    onCloseDecision();
                }}
              >
                Aprovar pedido
              </Button>
            </>
          }
        >
          <TextareaField
            label="Justificativa da decisão"
            value={decisionText}
            onValueChange={onDecisionTextChange}
            maxLength={2000}
            required
          />
        </Modal>
      ) : null}

      {claimModal ? (
        <Modal
          open
          title="Abrir pedido de cobertura"
          description="Descreva o problema que deve ser analisado dentro da garantia ativa."
          onClose={() => {
            if (busy === null) onCloseClaim();
          }}
          closeOnEscape={busy === null}
          footer={
            <>
              <Button
                variant="secondary"
                disabled={busy !== null}
                onClick={onCloseClaim}
              >
                Cancelar
              </Button>
              <Button
                variant="primary"
                loading={busy === claimModal.id}
                disabled={!claimText.trim()}
                onClick={async () => {
                  if (await onSubmitClaim(claimModal, claimText.trim()))
                    onCloseClaim();
                }}
              >
                Abrir pedido
              </Button>
            </>
          }
        >
          <TextareaField
            label="Descrição do problema coberto"
            value={claimText}
            onValueChange={onClaimTextChange}
            maxLength={2000}
            required
          />
        </Modal>
      ) : null}
    </>
  );
}
