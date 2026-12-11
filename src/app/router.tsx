/**
 * Define as rotas públicas e autenticadas da SPA e associa o boundary de erro às rotas principais.
 *
 * @remarks
 * Contratos principais: `appRouter`. Integrações de biblioteca: `react-router-dom`. Efeitos observáveis: navegação de rota.
 */
import { Navigate, createBrowserRouter } from "react-router-dom";
import AuthPage from "../pages/auth/AuthPage";
import LandingPage from "../pages/home/HomePage";
import HomePanel from "../pages/painel/homePanel";
import RouteErrorBoundary from "../router/RouteErrorBoundary";

export const appRouter = createBrowserRouter([
  { path: "/", element: <LandingPage />, errorElement: <RouteErrorBoundary /> },
  {
    path: "/auth",
    element: <AuthPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/2fa",
    element: <AuthPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/reset-password",
    element: <AuthPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/painel",
    element: <HomePanel />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/ticket",
    element: <Navigate to="/painel?secao=novo-atendimento" replace />,
    errorElement: <RouteErrorBoundary />,
  },
]);
