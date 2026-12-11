/**
 * Implementa o hook usePainelAuth, encapsulando estado e ciclo de vida associados ao fluxo de Painel Auth.
 *
 * @remarks
 * Contratos principais: `usePainelAuth`. Integrações de biblioteca: `react`, `react-router-dom`. Efeitos observáveis: navegação de rota.
 */
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getSession } from "../../../services/auth.service";
import type { PerfilSessao } from "../types/homePanel.types";

export function usePainelAuth(): {
  checking: boolean;
  perfil: PerfilSessao | null;
} {
  const [checking, setChecking] = useState(true);
  const [perfil, setPerfil] = useState<PerfilSessao | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    let active = true;
    void getSession()
      .then((session) => {
        if (!active) return;
        if (
          session.mustChangePassword ||
          session.accountStatus === "PENDING_PASSWORD_CHANGE"
        ) {
          const returnTo = `${location.pathname}${location.search}`;
          navigate(`/auth?returnTo=${encodeURIComponent(returnTo)}`, {
            replace: true,
          });
          return;
        }
        setPerfil(session as PerfilSessao);
        setChecking(false);
      })
      .catch(() => {
        if (!active) return;
        const returnTo = `${location.pathname}${location.search}`;
        navigate(`/auth?returnTo=${encodeURIComponent(returnTo)}`, {
          replace: true,
        });
      });
    return () => {
      active = false;
    };
  }, [location.pathname, location.search, navigate]);
  return { checking, perfil };
}
