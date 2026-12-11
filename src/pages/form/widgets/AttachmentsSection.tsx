/** Export default: `AttachmentsSection`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel AttachmentsSection, responsável pela interface e interação do domínio Attachments Section.
 *
 * @remarks
 * Contratos principais: `AttachmentsSection`. Integrações de biblioteca: `react`. Efeitos observáveis: processamento de arquivos/FormData.
 */
import { Button, FileField } from "../../../design-system";
import { useRef } from "react";
import { ACCEPT_ARQUIVOS, MAX_ARQUIVO_BYTES } from "../constants/formPage.constants";
import { formatarBytes } from "../utils/formPage.utils";
import styles from "../formPage.module.css";

type Props = { arquivos: File[]; disabled: boolean; onSelecionar: (arquivos: File[]) => void; onRemover: (indice: number) => void };

export default function AttachmentsSection({ arquivos, disabled, onSelecionar, onRemover }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <section className={styles.attachments} aria-labelledby="attachments-title">
      <div className={styles.attachmentsHeader}>
        <div className={styles.attachmentsCopy}>
          <strong id="attachments-title" className={styles.attachmentsTitle}>
            Anexos
          </strong>
          <small className={styles.attachmentsHint}>
            Imagens e vídeos · até {formatarBytes(MAX_ARQUIVO_BYTES)} por arquivo
          </small>
        </div>
        <div className="srOnly">
          <FileField ref={inputRef} label="Selecionar anexos" accept={ACCEPT_ARQUIVOS} multiple disabled={disabled} onFilesChange={onSelecionar} />
        </div>
        <Button type="button" variant="secondary" className={styles.uploadButton} disabled={disabled} onClick={() => inputRef.current?.click()}><span aria-hidden="true">↥</span>Adicionar arquivos</Button>
      </div>
      {arquivos.length === 0 ? <div className={styles.emptyAttachments}>Nenhum arquivo selecionado.</div> : (
        <ul className={styles.fileList}>
          {arquivos.map((arquivo, indice) => (
            <li key={`${arquivo.name}-${arquivo.size}-${arquivo.lastModified}`}>
              <div className={styles.fileInfo}><strong title={arquivo.name}>{arquivo.name}</strong><span>{formatarBytes(arquivo.size)}</span></div>
              <Button type="button" variant="ghost" size="sm" className={styles.removeFileButton} disabled={disabled} onClick={() => onRemover(indice)} aria-label={`Remover ${arquivo.name}`}>Remover</Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
