/** Export default: `LandingPage`, principal contrato consumível deste módulo. */
/**
 * Renderiza a landing page institucional da WIZEN, resolve o destino das chamadas para ação conforme o estado de autenticação e exibe as frentes de serviço e atendimento presencial.
 *
 * @remarks
 * Contratos principais: `LandingPage`. Integrações de biblioteca: `react`, `react-router-dom`. Efeitos observáveis: navegação de rota.
 */
import { Button, Heading } from "../../design-system";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CookieBanner from "../../components/privacy/CookieBanner";
import Footer from "../../components/footer";
import Header from "../../components/Header";
import { getPhysicalLocation } from "../../config/physicalLocation";
import { getAuthStatus } from "../../services/auth.service";
import { atendimentoDestination } from "../../shared/auth/navigation";
import {
  ArrowRightIcon,
  LandingLocationSection,
  SolutionIcon,
  type SolutionIconId,
} from "./LandingSections";
import styles from "./home.module.css";

const trustHighlights: Array<{
  id: string;
  title: string;
  description: string;
  icon: Exclude<SolutionIconId, "solar">;
}> = [
  {
    id: "protocolo",
    title: "Protocolo rastreável",
    description: "Histórico, anexos e atualizações em um único painel",
    icon: "protocol",
  },
  {
    id: "diagnostico",
    title: "Diagnóstico transparente",
    description: "Etapas técnicas claras da triagem até a devolução",
    icon: "diagnostics",
  },
  {
    id: "protecao",
    title: "Proteção pós-serviço",
    description: "Garantias, coberturas e suporte sem perder o contexto",
    icon: "shield",
  },
];

const valuePillars = [
  {
    index: "01",
    title: "Protocolo único",
    description:
      "Cada solicitação nasce com histórico, anexos e etapas centralizadas em um só lugar.",
  },
  {
    index: "02",
    title: "Fluxo transparente",
    description:
      "Diagnóstico técnico, decisões comerciais e aprovações sem perda de contexto.",
  },
  {
    index: "03",
    title: "Proteção pós-serviço",
    description:
      "Coberturas, garantias e acompanhamento contínuo disponíveis no mesmo painel.",
  },
];

const solucoes: Array<{
  id: string;
  nome: string;
  descricao: string;
  marker: string;
  icon: SolutionIconId;
}> = [
  {
    id: "atendimento",
    nome: "Atendimento técnico",
    descricao:
      "Abra um protocolo, envie anexos e acompanhe seu atendimento em um único painel.",
    marker: "01",
    icon: "protocol",
  },
  {
    id: "diagnostico",
    nome: "Diagnóstico e manutenção",
    descricao:
      "Fluxo técnico organizado para diagnóstico, manutenção, viabilidade e devolução.",
    marker: "02",
    icon: "diagnostics",
  },
  {
    id: "garantias",
    nome: "Garantias e proteção",
    descricao:
      "Acompanhe ofertas, coberturas, proteção pós-serviço e sinistros quando aplicáveis.",
    marker: "03",
    icon: "shield",
  },
  {
    id: "solar",
    nome: "Energia solar",
    descricao:
      "Tecnologia e suporte conectados à identidade de energia e soluções da WIZEN.",
    marker: "04",
    icon: "solar",
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [routing, setRouting] = useState(false);
  const location = getPhysicalLocation();

  async function openAttendance() {
    if (routing) return;
    setRouting(true);
    try {
      const status = await getAuthStatus();
      navigate(atendimentoDestination(status.isLogado));
    } catch {
      navigate(atendimentoDestination(false));
    } finally {
      setRouting(false);
    }
  }

  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="landing-title">
        <Header variant="hero" />
        <div className={styles.heroOverlay} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span className={styles.heroBadge}>
              <span className={styles.heroBadgeDot} aria-hidden="true" />
              LIMOEIRO DO NORTE • CEARÁ
            </span>
            <Heading level={1} id="landing-title">
              Tecnologia, Assistência e Energia Solar em{" "}
              <strong>Limoeiro do Norte</strong>
            </Heading>
            <p>
              Manutenção técnica para seu PC, notebook ou celular, soluções em
              tecnologia, atendimento organizado e serviços de energia solar do
              seu jeito.
            </p>
            <div className={styles.heroActions}>
              <Button
                variant="primary"
                size="lg"
                className={styles.heroCta}
                loading={routing}
                loadingLabel="Abrindo atendimento…"
                onClick={() => void openAttendance()}
              >
                <span>Quero ser atendido</span>
                <ArrowRightIcon />
              </Button>
              <a className={styles.heroSecondaryCta} href="#servicos">
                Conhecer soluções
              </a>
            </div>
          </div>

          <div className={styles.trustBar} aria-label="Diferenciais operacionais">
            {trustHighlights.map((item) => (
              <div key={item.id} className={styles.trustItem}>
                <div className={styles.trustIcon}>
                  <SolutionIcon icon={item.icon} size={20} />
                </div>
                <div className={styles.trustText}>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.brandSections}>
        <section id="sobre" className={styles.about}>
          <div className={styles.publicContainer}>
            <div className={styles.aboutIntro}>
              <div className={styles.aboutHeading}>
                <span className={styles.sectionEyebrow}>SOBRE-NÓS</span>
                <Heading level={2}>
                  Tecnologia próxima, atendimento organizado.
                </Heading>
              </div>
              <div className={styles.aboutParagraphs}>
                <p>
                  Somos uma empresa dedicada a oferecer tecnologia, assistência
                  e soluções de qualidade, unindo inovação, praticidade e
                  acompanhamento claro para atender nossos clientes com
                  eficiência e confiança.
                </p>
                <p className={styles.aboutSecondary}>
                  No WIZEN, o atendimento conecta protocolo, etapas técnicas,
                  decisões comerciais e proteção pós-serviço sem perder o
                  contexto de quem está sendo atendido.
                </p>
              </div>
            </div>

            <div className={styles.pillarsGrid}>
              {valuePillars.map((pillar) => (
                <article key={pillar.index} className={styles.pillarCard}>
                  <div className={styles.pillarHeader}>
                    <span className={styles.pillarIndex}>{pillar.index}</span>
                    <Heading level={3}>{pillar.title}</Heading>
                  </div>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="servicos" className={styles.solutions}>
          <div className={styles.publicContainer}>
            <div className={styles.solutionsHeader}>
              <div className={styles.solutionsTitles}>
                <span className={styles.sectionEyebrow}>ECOSSISTEMA WIZEN</span>
                <Heading level={2}>Soluções em destaque</Heading>
                <p>
                  Serviços e fluxos que já fazem parte do ecossistema WIZEN.
                </p>
              </div>
              <span className={styles.solutionsBadge}>4 frentes integradas</span>
            </div>

            <div className={styles.solutionsGrid}>
              {solucoes.map((solucao) => (
                <article key={solucao.id} className={styles.solutionCard}>
                  <div className={styles.solutionVisual} aria-hidden="true">
                    <span className={styles.solutionIconWrap}>
                      <SolutionIcon icon={solucao.icon} size={22} />
                    </span>
                    <span className={styles.solutionMarker}>{solucao.marker}</span>
                  </div>
                  <div className={styles.solutionInfo}>
                    <div className={styles.solutionCopy}>
                      <Heading level={3}>{solucao.nome}</Heading>
                      <p>{solucao.descricao}</p>
                    </div>
                    <button
                      type="button"
                      className={styles.solutionAction}
                      onClick={() => void openAttendance()}
                    >
                      <span>Ver detalhes</span>
                      <ArrowRightIcon />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <LandingLocationSection
          location={location}
          routing={routing}
          onOpenAttendance={() => void openAttendance()}
        />

        <Footer variant="brand" />
      </div>
      <CookieBanner />
    </div>
  );
}
