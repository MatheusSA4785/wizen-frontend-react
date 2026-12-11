/**
 * Implementa o hook useFormSession, encapsulando estado e ciclo de vida associados ao fluxo de Form Session.
 *
 * @remarks
 * Contratos principais: `useFormSession`. Integrações de biblioteca: `react`, `react-router-dom`. Efeitos observáveis: navegação de rota.
 */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useToast } from "../../../components/toast/use-toast";
import { ROTAS_FORM } from "../constants/formPage.constants";
import {
  AtendimentoApiError,
  obterPerfilSessao,
} from "../services/atendimentoForm.service";
import type { PerfilSessao } from "../types/formPage.types";

export function useFormSession() {
  const navigate = useNavigate();
  const toast = useToast();
  const [perfil, setPerfil] = useState<PerfilSessao | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let ativo = true;

    void obterPerfilSessao()
      .then((sessao) => {
        if (!ativo) return;

        setPerfil(sessao);
        setChecking(false);
      })
      .catch((erro: unknown) => {
        if (!ativo) return;

        const mensagem =
          erro instanceof AtendimentoApiError && erro.status >= 500
            ? "Não foi possível validar a sessão agora."
            : "Você precisa estar autenticado.";

        toast.warning(mensagem, undefined, 1200);
        navigate(ROTAS_FORM.login, { replace: true });
      });

    return () => {
      ativo = false;
    };
  }, [navigate, toast]);

  return { checking, perfil };
}
