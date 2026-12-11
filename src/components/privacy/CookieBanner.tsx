/**
 * Banner de armazenamento opcional do navegador.
 * As escolhas são locais ao navegador e não são enviadas ao backend.
 */
import { useEffect, useState } from "react";
import { Button, CheckboxField, Modal } from "../../design-system";
import {
  BROWSER_STORAGE_CONSENT_KEY,
  PRIVACY_EVENT,
} from "../../preferences/preferences";
import styles from "./privacy.module.css";

type StoredConsent = {
  preferences: boolean;
  savedAt: string;
};

function readConsent(): StoredConsent | null {
  try {
    const raw = window.localStorage.getItem(BROWSER_STORAGE_CONSENT_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<StoredConsent>;
    if (typeof value.preferences !== "boolean") return null;
    return { preferences: value.preferences, savedAt: String(value.savedAt ?? "") };
  } catch {
    return null;
  }
}

export default function CookieBanner() {
  const [stored, setStored] = useState<StoredConsent | null>(readConsent);
  const [visible, setVisible] = useState(() => !readConsent());
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [allowPreferences, setAllowPreferences] = useState(
    () => readConsent()?.preferences ?? false,
  );

  useEffect(() => {
    const reopen = () => {
      const current = readConsent();
      setAllowPreferences(current?.preferences ?? false);
      setVisible(true);
      setPreferencesOpen(true);
    };
    window.addEventListener("wizen:open-cookie-preferences", reopen);
    return () => window.removeEventListener("wizen:open-cookie-preferences", reopen);
  }, []);

  function persist(preferences: boolean) {
    const next: StoredConsent = {
      preferences,
      savedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(BROWSER_STORAGE_CONSENT_KEY, JSON.stringify(next));
    setStored(next);
    setAllowPreferences(preferences);
    setVisible(false);
    setPreferencesOpen(false);
    window.dispatchEvent(new Event(PRIVACY_EVENT));
  }

  if (!visible) return null;

  return (
    <div className={styles.cookieLayer} aria-live="polite">
      <section className={styles.cookieBanner} aria-label="Preferências de armazenamento">
        <div>
          <strong>Privacidade e armazenamento</strong>
          <p>
            O WIZEN usa cookies essenciais para autenticação e proteção da sessão.
            Você também pode autorizar o armazenamento local de preferências de
            aparência. Não há ferramentas de analytics ou publicidade ativadas
            nesta versão.
          </p>
        </div>
        <div className={styles.cookieActions}>
          <Button type="button" className={styles.ghostButton} onClick={() => setPreferencesOpen(true)}>
            Configurar
          </Button>
          <Button type="button" className={styles.secondaryButton} onClick={() => persist(false)}>
            Somente essenciais
          </Button>
          <Button type="button" className={styles.primaryButton} onClick={() => persist(true)}>
            Permitir preferências
          </Button>
        </div>
      </section>

      <Modal
        open={preferencesOpen}
        onClose={() => setPreferencesOpen(false)}
        title="Preferências de armazenamento"
        description="Os cookies essenciais permanecem ativos para autenticação e segurança. A opção abaixo controla apenas a persistência das preferências visuais neste navegador."
        footer={
          <>
            <Button type="button" variant="secondary" onClick={() => persist(false)}>
              Somente essenciais
            </Button>
            <Button type="button" variant="primary" onClick={() => persist(allowPreferences)}>
              Salvar escolhas
            </Button>
          </>
        }
      >
        <div className={styles.preferenceList}>
          <CheckboxField
            className={styles.preferenceItem}
            label="Preferências de aparência"
            helpText="Tema, contraste, densidade e movimento. Quando desativada, essas preferências duram apenas nesta sessão."
            checked={allowPreferences}
            onCheckedChange={setAllowPreferences}
          />
          <p className={styles.mutedText}>
            Estado atual: {stored ? (stored.preferences ? "preferências autorizadas" : "somente essenciais") : "ainda não escolhido"}.
          </p>
        </div>
      </Modal>
    </div>
  );
}
