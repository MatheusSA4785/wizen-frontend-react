/** Export default: `RouteErrorBoundary`, principal contrato consumível deste módulo. */
/**
 * Renderiza a recuperação visual de erros de rota e oferece retorno seguro para pontos conhecidos da aplicação.
 *
 * @remarks
 * Contratos principais: `RouteErrorBoundary`. Integrações de biblioteca: `react-router-dom`. Efeitos observáveis: listeners/eventos do navegador, saída de console.
 */
import { Button, Heading } from "../design-system";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import styles from "./routeErrorBoundary.module.css";

function errorMessage(error: unknown): string {
  if (isRouteErrorResponse(error)) {
    if (error.status === 404) return "A página solicitada não foi encontrada.";
    if (error.status === 401)
      return "Sua sessão não é mais válida. Entre novamente para continuar.";
    if (error.status === 403)
      return "Você não possui permissão para acessar esta área.";
    return `Não foi possível carregar esta área (${error.status}).`;
  }

  if (error instanceof DOMException && error.name === "NotFoundError") {
    return "A interface do navegador ficou fora de sincronia. Recarregue a página para continuar.";
  }

  return "Ocorreu uma falha inesperada ao carregar esta área.";
}

/**
 * Fallback visual das rotas.
 *
 * O erro original continua disponível no console para diagnóstico, enquanto a
 * interface evita expor o ErrorBoundary padrão do React Router ao usuário.
 */
export default function RouteErrorBoundary() {
  const error = useRouteError();
  const message = errorMessage(error);

  console.error("Falha capturada pelo roteador WIZEN:", error);

  return (
    <main className={styles.page} role="alert">
      <section className={styles.card}>
        <span className={styles.eyebrow}>WIZEN</span>
        <Heading level={1}>Não foi possível concluir esta navegação</Heading>
        <p>{message}</p>

        <div className={styles.actions}>
          <Button type="button" onClick={() => window.location.reload()}>
            Recarregar página
          </Button>
          <a href="/">Voltar ao início</a>
        </div>
      </section>
    </main>
  );
}
