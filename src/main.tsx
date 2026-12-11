/**
 * Inicializa a aplicação React, aplica preferências antes da montagem visual e conecta os providers globais ao roteador.
 *
 * @remarks
 * Integrações de biblioteca: `react`, `react-dom`, `react-router-dom`. Efeitos observáveis: alteração/leitura do DOM.
 */
import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { AppProviders } from "./app/AppProviders";
import { appRouter } from "./app/router";
import { bootstrapPreferences } from "./preferences/preferences";

bootstrapPreferences();

const container = document.getElementById("root");
if (!container) throw new Error("Elemento #root não encontrado.");

createRoot(container).render(
  <StrictMode>
    <AppProviders>
      <RouterProvider router={appRouter} />
    </AppProviders>
  </StrictMode>,
);
