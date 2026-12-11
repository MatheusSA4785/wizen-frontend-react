/**
 * Ícones vetoriais e seção de atendimento presencial da landing page WIZEN.
 */
import { Button, Heading } from "../../design-system";
import type { PhysicalLocation } from "../../config/physicalLocation";
import styles from "./home.module.css";

export type SolutionIconId = "protocol" | "diagnostics" | "shield" | "solar";

export function SolutionIcon({
  icon,
  size = 22,
}: {
  icon: SolutionIconId;
  size?: number;
}) {
  if (icon === "protocol") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9 2 2 4-4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (icon === "diagnostics") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (icon === "shield") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m9 12 2 2 4-4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.333 8h9.334M8.667 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LandingLocationSection({
  location,
  routing,
  onOpenAttendance,
}: {
  location: PhysicalLocation;
  routing: boolean;
  onOpenAttendance: () => void;
}) {
  return (
    <section
      id="atendimento"
      className={styles.locationSection}
      aria-label="Atendimento presencial"
    >
      <div className={styles.publicContainer}>
        <div className={styles.locationCard}>
          <div className={styles.locationDetails}>
            <span className={styles.locationEyebrow}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
              </svg>
              ATENDIMENTO PRESENCIAL
            </span>
            <Heading level={2}>
              {location.name} — {location.kind}
            </Heading>
            {location.address ? (
              <address className={styles.locationAddress}>
                {location.address}
                {location.city ? ` · ${location.city}` : ""}
              </address>
            ) : (
              <p className={styles.locationAddress}>
                Confirme o endereço presencial com a equipe WIZEN antes de levar
                o equipamento.
              </p>
            )}
            <div className={styles.locationMeta}>
              {location.hours && (
                <span className={styles.locationMetaItem}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                    <path
                      d="M12 6v6l4 2"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  {location.hours}
                </span>
              )}
              {location.phone && (
                <span className={styles.locationMetaItem}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {location.phone}
                </span>
              )}
              {location.mapUrl && (
                <a
                  className={styles.locationMapLink}
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir localização ↗
                </a>
              )}
            </div>
          </div>

          <div className={styles.locationCtaWrap}>
            <Button
              variant="primary"
              size="lg"
              className={styles.heroCta}
              loading={routing}
              loadingLabel="Abrindo atendimento…"
              onClick={onOpenAttendance}
            >
              <span>Quero ser atendido</span>
              <ArrowRightIcon />
            </Button>
            <span className={styles.locationHelper}>
              Acompanhe seu protocolo online 24h
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
