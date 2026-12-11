/** Export default: `RulesPanel`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel RulesPanel, responsável pela interface e interação do domínio Rules Panel.
 *
 * @remarks
 * Contratos principais: `RulesPanel`.
 */
import { Heading } from "../../../design-system";
import PhysicalLocationNotice from "../../../components/physical/PhysicalLocationNotice";
import { ESTADOS_ATENDIMENTO } from "../constants/homePanel.constants";
import styles from "./accountPrivacy.module.css";
import sharedStyles from "./shared.module.css";

export default function RulesPanel() {
  return (
    <div className={sharedStyles.moduleStack}>
      <section className={sharedStyles.modulePanel}>
        <span className={sharedStyles.eyebrow}>Orientações</span>
        <Heading level={2}>Como o atendimento funciona</Heading>
        <PhysicalLocationNotice context="atendimento" />
        <div className={styles.rulesGrid}>
          <article>
            <strong>Prioridade</strong>
            <p>
              Atendimentos G5 têm prioridade máxima. Em caso de empate, o
              protocolo mais antigo vem primeiro.
            </p>
          </article>
          <article>
            <strong>Prazo para entrega</strong>
            <p>
              Prioridades G4 e G5 têm até 3 dias; G1 a G3 têm até 1 semana para
              entrega ou envio do equipamento. O destino presencial é sempre o
              local indicado acima.
            </p>
          </article>
          <article>
            <strong>Etapas protegidas</strong>
            <p>
              Diagnóstico, orçamento, aprovação, pagamento, manutenção e
              devolução seguem sua ordem própria e não podem ser pulados por um
              simples avanço de situação.
            </p>
          </article>
          <article>
            <strong>Pagamento</strong>
            <p>
              A versão atual usa apenas simulação de pagamento. Nenhum valor
              real é movimentado pelo sistema.
            </p>
          </article>
          <article>
            <strong>Garantia</strong>
            <p>
              Garantias podem ser oferecidas ao cliente ou concedidas como
              cortesia pelo administrador, sempre respeitando a conclusão do
              serviço e a vigência. Quando o equipamento precisar ser avaliado,
              ele deve ser levado ao local físico configurado.
            </p>
          </article>
          <article>
            <strong>Privacidade</strong>
            <p>
              Os documentos de privacidade, termos de uso e armazenamento ficam
              disponíveis nos links do rodapé. O usuário pode escolher se as
              preferências visuais serão mantidas neste navegador.
            </p>
          </article>
        </div>
      </section>
      <section className={sharedStyles.modulePanel}>
        <span className={sharedStyles.eyebrow}>Etapas do protocolo</span>
        <Heading level={2}>Jornada completa</Heading>
        <div className={styles.statesReferenceGrid}>
          {ESTADOS_ATENDIMENTO.map((e) => (
            <article
              key={e.valor}
              data-terminal={e.tipo === "TERMINAL" ? "true" : undefined}
            >
              <span>{e.ordem}</span>
              <div>
                <strong>{e.rotulo}</strong>
                <p>{e.descricao}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
