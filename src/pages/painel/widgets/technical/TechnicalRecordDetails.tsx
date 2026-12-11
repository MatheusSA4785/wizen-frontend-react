/** Export default: `TechnicalRecordDetails`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel TechnicalRecordDetails, responsável pela interface e interação do domínio Technical Record Details.
 *
 * @remarks
 * Contratos principais: `TechnicalRecordDetails`.
 */
import type { RegistroTecnico } from "../../services/technical.contracts";
import styles from "../technicalFlow.module.css";

type Props = { record: RegistroTecnico };

type DetailProps = { label: string; value: string | number | null | undefined };

function Detail({ label, value }: DetailProps) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div>
      <strong>{label}</strong>
      <span>{String(value).replaceAll("_", " ")}</span>
    </div>
  );
}

/**
 * Renders only fields declared by the backend technical DTOs. It deliberately
 * avoids reflection over arbitrary response objects so secrets/new fields do
 * not start appearing in the UI by accident.
 */
export default function TechnicalRecordDetails({ record }: Props) {
  if ("descricao" in record) {
    return (
      <div className={styles.safeObject}>
        <Detail label="Técnico" value={record.tecnicoNome} />
        <Detail label="Descrição" value={record.descricao} />
        <Detail label="Resultado" value={record.resultado} />
      </div>
    );
  }

  if ("descricaoServico" in record) {
    return (
      <div className={styles.safeObject}>
        <Detail label="Técnico" value={record.tecnicoNome} />
        <Detail label="Serviço executado" value={record.descricaoServico} />
        <Detail label="Peças trocadas" value={record.pecasTrocadas} />
      </div>
    );
  }

  if ("detalhamento" in record) {
    return (
      <div className={styles.safeObject}>
        <Detail label="Técnico" value={record.tecnicoNome} />
        <Detail label="Detalhamento" value={record.detalhamento} />
        <Detail
          label="Orientações ao cliente"
          value={record.orientacoesCliente}
        />
        <Detail label="Aprovador" value={record.aprovadorNome} />
        <Detail label="Aprovado em" value={record.aprovadoEm} />
      </div>
    );
  }

  return (
    <div className={styles.safeObject}>
      <Detail label="Responsável" value={record.responsavelNome} />
      <Detail label="Forma de devolução" value={record.modo} />
      <Detail label="Data de devolução" value={record.dataDevolucao} />
      <Detail label="Condições do equipamento" value={record.laudoTecnico} />
      <Detail label="Observação" value={record.observacao} />
      <Detail
        label="Recebimento confirmado por"
        value={record.confirmadaPorNome}
      />
      <Detail label="Confirmado em" value={record.confirmadaEm} />
    </div>
  );
}
