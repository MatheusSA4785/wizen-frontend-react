/**
 * Fornece a interface de edição das preferências visuais mantidas pelo contexto de preferências.
 *
 * @remarks
 * Contratos principais: `PreferencesDialog`.
 */
import { Button, Modal, SelectField } from "../design-system";
import { usePreferences } from "./usePreferences";

export function PreferencesDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { preferences, updatePreferences, resetPreferences, persistent } =
    usePreferences();
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Aparência e acessibilidade"
      description={
        persistent
          ? "Suas preferências podem permanecer entre sessões porque a categoria Preferências foi autorizada."
          : "As escolhas funcionam nesta sessão. Autorize cookies de Preferências para mantê-las entre sessões."
      }
      footer={
        <>
          <Button variant="ghost" onClick={resetPreferences}>
            Restaurar padrão
          </Button>
          <Button variant="primary" onClick={onClose}>
            Concluir
          </Button>
        </>
      }
    >
      <div className="wizenPreferenceGrid">
        <SelectField
          label="Aparência"
          value={preferences.theme}
          onValueChange={(value) =>
            updatePreferences({ theme: value as typeof preferences.theme })
          }
        >
          <option value="system">Sistema</option>
          <option value="light">Claro</option>
          <option value="dark">Escuro</option>
        </SelectField>
        <SelectField
          label="Contraste"
          value={preferences.contrast}
          onValueChange={(value) =>
            updatePreferences({
              contrast: value as typeof preferences.contrast,
            })
          }
        >
          <option value="standard">Padrão</option>
          <option value="high">Alto contraste</option>
        </SelectField>
        <SelectField
          label="Densidade"
          value={preferences.density}
          onValueChange={(value) =>
            updatePreferences({ density: value as typeof preferences.density })
          }
        >
          <option value="comfortable">Confortável</option>
          <option value="compact">Compacta</option>
        </SelectField>
        <SelectField
          label="Movimento"
          value={preferences.motion}
          onValueChange={(value) =>
            updatePreferences({ motion: value as typeof preferences.motion })
          }
        >
          <option value="system">Sistema</option>
          <option value="reduced">Reduzido</option>
        </SelectField>
      </div>
    </Modal>
  );
}
