/** Export default: `AttachmentsPanel`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel AttachmentsPanel, responsável pela interface e interação do domínio Attachments Panel.
 *
 * @remarks
 * Contratos principais: `AttachmentsPanel`. Integrações de biblioteca: `react`. Efeitos observáveis: alteração/leitura do DOM, listeners/eventos do navegador, temporizadores, processamento de arquivos/FormData, download/objetos URL.
 */
import { useRef, useState } from "react";
import {
  Button,
  ConfirmDialog,
  FileField,
  Heading,
} from "../../../design-system";
import { useAtendimentoAnexos } from "../hooks/useAtendimentoAnexos";
import { PERMISSOES } from "../permissions/permission.types";
import { usePermissions } from "../permissions/usePermissions";
import {
  adicionarAnexos,
  excluirAnexo,
  obterArquivoAnexo,
} from "../services/atendimento.service";
import type { AnexoAtendimento } from "../types/homePanel.types";
import {
  dataHora,
  extensaoArquivo,
  tamanhoArquivo,
} from "../utils/homePanel.utils";
import OwnerIdentity from "./OwnerIdentity";
import styles from "./attachments.module.css";
import sharedStyles from "./shared.module.css";

type Props = { atendimentoId: number; isOwner: boolean; showOwner: boolean };
const MAX = 50 * 1024 * 1024;
const ACCEPT =
  "image/jpeg,image/png,image/gif,video/mp4,video/webm,application/pdf,application/zip,text/plain,text/csv,.txt,.log,.md";
const MIME_PERMITIDOS = new Set([
  "image/jpeg",
  "image/png",
  "image/gif",
  "video/mp4",
  "video/webm",
  "application/pdf",
  "application/zip",
  "text/plain",
  "text/csv",
]);

function category(mime: string) {
  if (mime.startsWith("image/")) return "IMG";
  if (mime.startsWith("video/")) return "VÍD";
  if (mime === "application/pdf") return "PDF";
  return extensaoArquivo(mime) || "ARQ";
}

function preview(mime: string) {
  return (
    mime.startsWith("image/") ||
    mime.startsWith("video/") ||
    mime === "application/pdf" ||
    mime.startsWith("text/")
  );
}

export default function AttachmentsPanel({
  atendimentoId,
  isOwner,
  showOwner,
}: Props) {
  const { can, ready } = usePermissions([
    PERMISSOES.VIEW_ATENDIMENTO_FILES,
    PERMISSOES.UPLOAD_OWN_ATENDIMENTO_FILE,
    PERMISSOES.MANAGE_ATENDIMENTO_FILES,
    PERMISSOES.DELETE_ATENDIMENTO_FILE,
  ]);
  const canView = can(PERMISSOES.VIEW_ATENDIMENTO_FILES);
  const canUpload = isOwner
    ? can(PERMISSOES.UPLOAD_OWN_ATENDIMENTO_FILE)
    : can(PERMISSOES.MANAGE_ATENDIMENTO_FILES);
  // Exclusão é excepcional e administrativa. Ownership nunca concede exclusão.
  const canDelete = can(PERMISSOES.DELETE_ATENDIMENTO_FILE);
  const { anexos, total, loading, erro, recarregar } = useAtendimentoAnexos(
    atendimentoId,
    ready && canView,
  );
  const [busy, setBusy] = useState<number | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<AnexoAtendimento | null>(
    null,
  );
  const input = useRef<HTMLInputElement>(null);

  if (!ready || !canView) return null;

  async function open(anexo: AnexoAtendimento, download = false) {
    if (busy !== null || !canView) return;
    setBusy(anexo.id);
    setActionError(null);
    const tab = !download ? window.open("about:blank", "_blank") : null;
    try {
      const file = await obterArquivoAnexo(anexo.id);
      const url = URL.createObjectURL(file.blob);
      if (download) {
        const link = document.createElement("a");
        link.href = url;
        link.download =
          file.nomeSugerido ||
          anexo.nomeOriginal ||
          anexo.nomeArquivo ||
          `anexo-${anexo.id}`;
        link.click();
      } else if (tab) {
        tab.opener = null;
        tab.location.href = url;
      } else {
        window.open(url, "_blank", "noopener,noreferrer");
      }
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (error) {
      tab?.close();
      setActionError(
        error instanceof Error
          ? error.message
          : "Não foi possível abrir o anexo.",
      );
    } finally {
      setBusy(null);
    }
  }

  async function upload(files: File[]) {
    if (!canUpload || files.length === 0) return;
    const tooLarge = files.find((file) => file.size > MAX);
    if (tooLarge) {
      setActionError(`${tooLarge.name} excede 50 MB.`);
      if (input.current) input.current.value = "";
      return;
    }
    const unsupported = files.find(
      (file) => file.type && !MIME_PERMITIDOS.has(file.type),
    );
    if (unsupported) {
      setActionError(`${unsupported.name} possui formato não permitido.`);
      if (input.current) input.current.value = "";
      return;
    }
    setBusy(-1);
    setActionError(null);
    try {
      await adicionarAnexos(atendimentoId, files);
      recarregar();
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Não foi possível adicionar anexos.",
      );
    } finally {
      setBusy(null);
      if (input.current) input.current.value = "";
    }
  }

  async function confirmRemove() {
    const anexo = pendingDelete;
    if (!anexo || !canDelete) return;
    setBusy(anexo.id);
    setActionError(null);
    try {
      await excluirAnexo(anexo.id);
      setPendingDelete(null);
      recarregar();
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Não foi possível excluir o anexo.",
      );
    } finally {
      setBusy(null);
    }
  }

  return (
    <section className={styles.attachmentsPanel}>
      <div className={sharedStyles.sectionTitle}>
        <div>
          <Heading level={3}>Anexos do atendimento</Heading>
          <p>
            Até 50 MB por arquivo. Sua autorização é verificada novamente em
            cada operação.
          </p>
        </div>
        <span>{loading ? "Carregando…" : `${total} arquivo(s)`}</span>
      </div>

      {canUpload ? (
        <div className={styles.attachmentToolbar}>
          <FileField
            ref={input}
            className={styles.visuallyHidden}
            id={`attach-${atendimentoId}`}
            label="Adicionar anexos"
            accept={ACCEPT}
            multiple
            disabled={busy !== null}
            onFilesChange={(files) => void upload(files)}
          />
          <Button
            type="button"
            variant="secondary"
            disabled={busy !== null}
            loading={busy === -1}
            loadingLabel="Enviando…"
            onClick={() => input.current?.click()}
          >
            Adicionar anexos
          </Button>
        </div>
      ) : (
        <p className={sharedStyles.controlHint}>
          Anexos disponíveis somente para consulta.
        </p>
      )}

      {erro && <div className={styles.attachmentsError}>{erro}</div>}
      {actionError && (
        <div className={styles.attachmentsError}>{actionError}</div>
      )}
      {!loading && !erro && anexos.length === 0 && (
        <div className={styles.attachmentsEmpty}>
          <strong>Nenhum anexo enviado</strong>
          <span>Fotos, vídeos ou documentos autorizados aparecerão aqui.</span>
        </div>
      )}

      {anexos.length > 0 && (
        <div className={styles.attachmentsList}>
          {anexos.map((anexo) => (
            <article className={styles.attachmentItem} key={anexo.id}>
              <div className={styles.attachmentType}>
                {category(anexo.mimeType)}
              </div>
              <div className={styles.attachmentInfo}>
                <strong title={anexo.nomeOriginal || anexo.nomeArquivo}>
                  {anexo.nomeOriginal || anexo.nomeArquivo}
                </strong>
                <span>
                  {tamanhoArquivo(anexo.tamanho)} · {anexo.mimeType}
                </span>
                <small>Enviado em {dataHora(anexo.createdAt)}</small>
                <OwnerIdentity
                  owner={anexo.proprietario}
                  visible={showOwner}
                  compact
                  label="Proprietário do anexo"
                />
              </div>
              <div className={styles.attachmentActions}>
                {preview(anexo.mimeType) && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={busy !== null}
                    onClick={() => void open(anexo)}
                  >
                    Visualizar
                  </Button>
                )}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={busy !== null}
                  onClick={() => void open(anexo, true)}
                >
                  Baixar
                </Button>
                {canDelete && (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    disabled={busy !== null}
                    onClick={() => setPendingDelete(anexo)}
                  >
                    Excluir
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Excluir anexo"
        description={
          pendingDelete
            ? `O arquivo “${pendingDelete.nomeOriginal || pendingDelete.nomeArquivo}” será removido. Esta ação administrativa só é aceita nas fases autorizadas do atendimento.`
            : ""
        }
        confirmLabel="Excluir anexo"
        loading={pendingDelete ? busy === pendingDelete.id : false}
        onClose={() => {
          if (busy === null) setPendingDelete(null);
        }}
        onConfirm={confirmRemove}
      />
    </section>
  );
}
