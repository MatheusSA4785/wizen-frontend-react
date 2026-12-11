/** Export default: `AtendimentoForm`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel AtendimentoForm, responsável pela interface e interação do domínio Atendimento Form.
 *
 * @remarks
 * Contratos principais: `AtendimentoForm`. Integrações de biblioteca: `react`. Efeitos observáveis: processamento de arquivos/FormData.
 */
import { Heading } from "../../../design-system";
import type { FormEvent } from "react";
import PhysicalLocationNotice from "../../../components/physical/PhysicalLocationNotice";
import type {
  CampoFormulario,
  FormularioAtendimento,
  PerfilSessao,
} from "../types/formPage.types";
import AttachmentsSection from "./AttachmentsSection";
import DeviceSection from "./DeviceSection";
import FormActions from "./FormActions";
import PersonalInfoSection from "./PersonalInfoSection";
import ProblemSection from "./ProblemSection";
import styles from "../formPage.module.css";
type Props = {
  perfil: PerfilSessao;
  form: FormularioAtendimento;
  arquivos: File[];
  enviando: boolean;
  embedded?: boolean;
  onCampo: (campo: CampoFormulario, valor: string) => void;
  onSelecionarArquivos: (arquivos: File[]) => void;
  onRemoverArquivo: (indice: number) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onVoltar: () => void;
};
export default function AtendimentoForm({
  perfil,
  form,
  arquivos,
  enviando,
  embedded = false,
  onCampo,
  onSelecionarArquivos,
  onRemoverArquivo,
  onSubmit,
  onVoltar,
}: Props) {
  return (
    <form
      className={`${styles.formCard} ${embedded ? styles.embeddedCard : ""}`}
      onSubmit={onSubmit}
    >
      <div className={styles.formHeading}>
        <span>Novo atendimento</span>
        <Heading level={1}>Conte o que aconteceu</Heading>
        <p>
          O chamado será registrado e analisado antes de entrar na fila de
          atendimento.
        </p>
      </div>
      <PersonalInfoSection
        form={form}
        perfil={perfil}
        disabled={enviando}
        onChange={onCampo}
      />
      <DeviceSection form={form} disabled={enviando} onChange={onCampo} />
      <PhysicalLocationNotice context="atendimento" compact />
      <ProblemSection form={form} disabled={enviando} onChange={onCampo} />
      <AttachmentsSection
        arquivos={arquivos}
        disabled={enviando}
        onSelecionar={onSelecionarArquivos}
        onRemover={onRemoverArquivo}
      />
      <FormActions enviando={enviando} onVoltar={onVoltar} />
    </form>
  );
}
