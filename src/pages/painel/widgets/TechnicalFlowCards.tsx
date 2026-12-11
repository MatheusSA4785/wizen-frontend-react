/**
 * Export default: `TechnicalFlowCards`, componente que coordena a interface do fluxo técnico do atendimento.
 * Integra estado React, contratos técnicos, permissões e callbacks de atualização consumidos pelo painel.
 */
import { useEffect, useState } from "react";
import PhysicalLocationNotice from "../../../components/physical/PhysicalLocationNotice";
import {
  Button,
  Heading,
  Modal,
  SelectField,
  TextareaField,
} from "../../../design-system";
import { usePermissions } from "../permissions/usePermissions";
import { PERMISSOES } from "../permissions/permission.types";
import {
  aprovarInviabilidade,
  confirmarDevolucao,
  obterRegistroTecnico,
  registrarDevolucao,
  registrarDiagnostico,
  registrarInviabilidade,
  registrarManutencao,
} from "../services/technical.service";
import type { EstadoAtendimento } from "../types/homePanel.types";
import type {
  DominioTecnico,
  ModoDevolucao,
  RegistroTecnico,
  ResultadoDiagnostico,
} from "../services/technical.contracts";
import OwnerIdentity from "./OwnerIdentity";
import TechnicalRecordDetails from "./technical/TechnicalRecordDetails";
import sharedStyles from "./shared.module.css";

type Domain = DominioTecnico;
type Resultado = ResultadoDiagnostico;
type Modo = "" | ModoDevolucao;
type Props = {
  id: number;
  estado: EstadoAtendimento;
  isOwner: boolean;
  showOwner: boolean;
  onUpdated: () => void;
};

const states: Partial<Record<EstadoAtendimento, Domain>> = {
  EM_DIAGNOSTICO: "diagnostico",
  EM_ANALISE_VIABILIDADE_TECNICA: "inviabilidade",
  EM_MANUTENCAO: "manutencao",
  AGUARDANDO_RETIRADA_ENTREGA: "devolucao",
  DEVOLVIDO: "devolucao",
  ENCERRADO_INVIABILIDADE_TECNICA_REPARO: "inviabilidade",
};
function domainTitle(domain: Domain) {
  return domain === "diagnostico"
    ? "Diagnóstico"
    : domain === "manutencao"
      ? "Manutenção"
      : domain === "inviabilidade"
        ? "Análise de viabilidade"
        : "Devolução";
}

export default function TechnicalFlowCards({
  id,
  estado,
  isOwner,
  showOwner,
  onUpdated,
}: Props) {
  const { can } = usePermissions([
    PERMISSOES.REGISTER_DIAGNOSTICO,
    PERMISSOES.REGISTER_MANUTENCAO,
    PERMISSOES.ANALYZE_VIABILIDADE,
    PERMISSOES.APPROVE_INVIABILIDADE,
    PERMISSOES.REGISTER_DEVOLUCAO,
    PERMISSOES.CONFIRM_OWN_DEVOLUCAO,
  ]);
  const domain = states[estado];
  const [record, setRecord] = useState<RegistroTecnico | null>(null);
  const [text, setText] = useState("");
  const [secondary, setSecondary] = useState("");
  const [resultado, setResultado] = useState<Resultado>("REQUER_MANUTENCAO");
  const [modo, setModo] = useState<Modo>("");
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    if (!domain) return;
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      setLoading(true);
      setError(null);
      void obterRegistroTecnico(id, domain)
        .then((value) => {
          if (active) setRecord(value);
        })
        .catch(() => {
          if (active) setRecord(null);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    });
    return () => {
      active = false;
    };
  }, [domain, id]);

  if (!domain) return null;

  async function run(
    permissionAllowed: boolean,
    fn: () => Promise<RegistroTecnico>,
  ) {
    if (busy || !permissionAllowed) return;
    setBusy(true);
    setError(null);
    try {
      const value = await fn();
      setRecord(value);
      setText("");
      setSecondary("");
      setModo("");
      setFormOpen(false);
      onUpdated();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Não foi possível concluir esta etapa.",
      );
    } finally {
      setBusy(false);
    }
  }

  const canDiagnose = can(PERMISSOES.REGISTER_DIAGNOSTICO);
  const canMaintenance = can(PERMISSOES.REGISTER_MANUTENCAO);
  const canViability = can(PERMISSOES.ANALYZE_VIABILIDADE);
  const canApproveViability = can(PERMISSOES.APPROVE_INVIABILIDADE);
  const canReturn = can(PERMISSOES.REGISTER_DEVOLUCAO);
  const canConfirmOwnReturn = isOwner && can(PERMISSOES.CONFIRM_OWN_DEVOLUCAO);
  const canOpenForm =
    !record &&
    ((domain === "diagnostico" && estado === "EM_DIAGNOSTICO" && canDiagnose) ||
      (domain === "manutencao" &&
        estado === "EM_MANUTENCAO" &&
        canMaintenance) ||
      (domain === "inviabilidade" &&
        estado === "EM_ANALISE_VIABILIDADE_TECNICA" &&
        canViability) ||
      (domain === "devolucao" &&
        estado === "AGUARDANDO_RETIRADA_ENTREGA" &&
        canReturn));

  const submitLabel =
    domain === "diagnostico"
      ? "Registrar diagnóstico"
      : domain === "manutencao"
        ? "Concluir manutenção"
        : domain === "inviabilidade"
          ? "Enviar para revisão"
          : "Formalizar devolução";
  const submitDisabled =
    busy ||
    (domain === "devolucao"
      ? !modo || !text.trim()
      : domain === "inviabilidade"
        ? !text.trim() || !secondary.trim()
        : !text.trim());

  function submitDomain() {
    if (domain === "diagnostico")
      return run(canDiagnose, () =>
        registrarDiagnostico(id, { descricao: text.trim(), resultado }),
      );
    if (domain === "manutencao")
      return run(canMaintenance, () =>
        registrarManutencao(id, {
          descricaoServico: text.trim(),
          pecasTrocadas: secondary.trim() || null,
        }),
      );
    if (domain === "inviabilidade")
      return run(canViability, () =>
        registrarInviabilidade(id, {
          detalhamento: text.trim(),
          orientacoesCliente: secondary.trim(),
        }),
      );
    return run(canReturn, () =>
      registrarDevolucao(id, {
        modo: modo as ModoDevolucao,
        laudoTecnico: text.trim(),
        observacao: secondary.trim() || null,
      }),
    );
  }

  return (
    <section className={sharedStyles.domainCard}>
      <div className={sharedStyles.domainHeader}>
        <div>
          <span className={sharedStyles.eyebrow}>Etapa do serviço</span>
          <Heading level={3}>{domainTitle(domain)}</Heading>
        </div>
        {canOpenForm ? (
          <Button variant="primary" size="sm" onClick={() => setFormOpen(true)}>
            {submitLabel}
          </Button>
        ) : null}
      </div>
      <PhysicalLocationNotice
        context={domain === "devolucao" ? "devolucao" : "manutencao"}
        compact
      />
      {loading ? (
        <div className={sharedStyles.loadingLine}>Carregando registro…</div>
      ) : null}
      {record ? (
        <>
          <OwnerIdentity
            owner={record.proprietario}
            visible={showOwner}
            compact
            label={`Proprietário do ${domainTitle(domain).toLowerCase()}`}
          />
          <TechnicalRecordDetails record={record} />
        </>
      ) : null}
      {error ? (
        <div className={sharedStyles.errorBox} role="alert">
          {error}
        </div>
      ) : null}
      {canApproveViability &&
      domain === "inviabilidade" &&
      estado === "EM_ANALISE_VIABILIDADE_TECNICA" &&
      record ? (
        <Button
          variant="danger"
          className={sharedStyles.dangerButton}
          loading={busy}
          onClick={() =>
            void run(canApproveViability, () => aprovarInviabilidade(id))
          }
        >
          Aprovar inviabilidade
        </Button>
      ) : null}
      {canConfirmOwnReturn &&
      domain === "devolucao" &&
      estado === "AGUARDANDO_RETIRADA_ENTREGA" &&
      record ? (
        <div className={sharedStyles.actionForm}>
          <p>
            O equipamento está pronto. Confirme o recebimento quando a devolução
            for concluída.
          </p>
          <Button
            variant="primary"
            loading={busy}
            onClick={() =>
              void run(canConfirmOwnReturn, () => confirmarDevolucao(id))
            }
          >
            Confirmar recebimento
          </Button>
        </div>
      ) : null}

      <Modal
        open={formOpen}
        onClose={() => {
          if (!busy) setFormOpen(false);
        }}
        title={submitLabel}
        description={`Atendimento #${id} · ${domainTitle(domain)}`}
        size={domain === "devolucao" ? "wide" : "md"}
        closeOnEscape={!busy}
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setFormOpen(false)}
              disabled={busy}
            >
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={() => void submitDomain()}
              loading={busy}
              disabled={submitDisabled}
            >
              {submitLabel}
            </Button>
          </>
        }
      >
        <div className={sharedStyles.actionForm}>
          {domain === "diagnostico" ? (
            <>
              <TextareaField
                label="Descrição do diagnóstico"
                maxLength={10000}
                value={text}
                onValueChange={setText}
                required
              />
              <SelectField
                label="Resultado"
                value={resultado}
                onValueChange={(value) => setResultado(value as Resultado)}
              >
                <option value="REQUER_MANUTENCAO">Precisa de manutenção</option>
                <option value="SEM_NECESSIDADE_MANUTENCAO">
                  Não precisa de manutenção
                </option>
                <option value="ANALISAR_VIABILIDADE_TECNICA">
                  Precisa avaliar viabilidade
                </option>
              </SelectField>
            </>
          ) : null}
          {domain === "manutencao" ? (
            <>
              <TextareaField
                label="Serviço executado"
                maxLength={10000}
                value={text}
                onValueChange={setText}
                required
              />
              <TextareaField
                label="Peças trocadas"
                maxLength={10000}
                value={secondary}
                onValueChange={setSecondary}
              />
            </>
          ) : null}
          {domain === "inviabilidade" ? (
            <>
              <TextareaField
                label="Detalhamento"
                maxLength={20000}
                value={text}
                onValueChange={setText}
                required
              />
              <TextareaField
                label="Orientações ao cliente"
                maxLength={10000}
                value={secondary}
                onValueChange={setSecondary}
                required
              />
            </>
          ) : null}
          {domain === "devolucao" ? (
            <>
              <SelectField
                label="Forma de devolução"
                value={modo}
                onValueChange={(value) => setModo(value as Modo)}
                required
              >
                <option value="">Selecione</option>
                <option value="RETIRADA">Retirada pelo cliente</option>
                <option value="ENVIO">Envio para o cliente</option>
              </SelectField>
              <TextareaField
                label="Condições do equipamento"
                maxLength={20000}
                value={text}
                onValueChange={setText}
                required
              />
              <TextareaField
                label="Observação"
                maxLength={5000}
                value={secondary}
                onValueChange={setSecondary}
              />
            </>
          ) : null}
        </div>
      </Modal>
    </section>
  );
}
