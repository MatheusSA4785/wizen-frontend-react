/**
 * Modal de apresentação para ativação e desativação da Verificação em Duas Etapas (2FA).
 */
import type { FormEvent, RefObject } from "react";

import { Button, Modal, Notice, TextField } from "../../../../design-system";
import styles from "../accountPrivacy.module.css";
import {
  normalizeTwoFactorCode,
  type TwoFactorDialogStep,
  type TwoFactorOperation,
} from "./useAccountTwoFactor";

type Props = {
  open: boolean;
  email: string;
  step: TwoFactorDialogStep;
  operation: TwoFactorOperation;
  code: string;
  starting: boolean;
  verifying: boolean;
  error: string | null;
  codeRef: RefObject<HTMLInputElement | null>;
  onClose: () => void;
  onCodeChange: (value: string) => void;
  onRequestCode: () => void;
  onSubmitVerification: (event: FormEvent<HTMLFormElement>) => void;
};

export default function AccountTwoFactorModal({
  open,
  email,
  step,
  operation,
  code,
  starting,
  verifying,
  error,
  codeRef,
  onClose,
  onCodeChange,
  onRequestCode,
  onSubmitVerification,
}: Props) {
  const isActivation = operation === "activation";
  const busy = starting || verifying;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        isActivation
          ? "Ativar verificação em duas etapas"
          : "Desativar verificação em duas etapas"
      }
      description={
        step === "verify"
          ? `Informe o código de 6 dígitos enviado para ${email}.`
          : isActivation
            ? "Confirme a solicitação para proteger sua conta com uma segunda etapa de autenticação."
            : "Para remover a proteção, confirme a solicitação e informe o código enviado para seu e-mail."
      }
      closeOnEscape={!busy}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={busy}>
            Cancelar
          </Button>

          {step === "verify" ? (
            <Button
              variant="primary"
              type="submit"
              form="account-two-factor-form"
              loading={verifying}
              loadingLabel="Confirmando…"
              disabled={verifying || normalizeTwoFactorCode(code).length !== 6}
            >
              {isActivation ? "Confirmar ativação" : "Confirmar desativação"}
            </Button>
          ) : (
            <Button
              variant="primary"
              type="button"
              loading={starting}
              loadingLabel="Enviando…"
              onClick={onRequestCode}
              disabled={starting}
            >
              Enviar código
            </Button>
          )}
        </>
      }
    >
      {error ? (
        <Notice tone="danger" role="alert">
          {error}
        </Notice>
      ) : null}

      {step === "verify" ? (
        <form
          id="account-two-factor-form"
          onSubmit={onSubmitVerification}
          className={styles.twoFactorForm}
          noValidate
        >
          <TextField
            ref={codeRef}
            id="account-two-factor-code"
            name="code"
            label="Código de verificação"
            value={code}
            onValueChange={onCodeChange}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            pattern="\d{6}"
            required
            disabled={verifying}
            helpText={
              code.length === 6
                ? isActivation
                  ? "Código completo. Confirme para finalizar a ativação."
                  : "Código completo. Confirme para finalizar a desativação."
                : "Digite os 6 números enviados para o e-mail da sua conta."
            }
          />
        </form>
      ) : (
        <div className={styles.twoFactorIntro}>
          <strong>Como funciona</strong>
          <p>
            O WIZEN enviará um código temporário para o endereço de e-mail
            cadastrado. A alteração somente será concluída depois que o código
            for validado.
          </p>
          <p>
            Não compartilhe esse código. Caso você não tenha solicitado a
            {isActivation ? " ativação" : " desativação"} da proteção, cancele
            esta janela e não conclua o processo.
          </p>
        </div>
      )}
    </Modal>
  );
}
