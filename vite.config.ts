/** Export default: `símbolo principal do módulo`, principal contrato consumível deste módulo. */
/**
 * Configura o bundler Vite, o servidor de desenvolvimento e o proxy /api para o serviço HTTP externo.
 *
 * @remarks
 * Integrações de biblioteca: `@vitejs/plugin-react`, `vite`.
 */
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type ProxyOptions } from "vite";

const API_PREFIX = "/api";
const DEFAULT_BACKEND_TARGET = "http://localhost:8080";

const ALLOWED_HOSTS = ["localhost", "desktop-73hnhen.tail6ca80e.ts.net", "0.tcp.sa.ngrok.io"];

function createBackendProxy(target: string): Record<string, ProxyOptions> {
  return {
    [API_PREFIX]: {
      target,
      changeOrigin: true,
      secure: false,
      rewrite: (path) => path.replace(/^\/api(?=\/|$)/, ""),
    },
  };
}

// O frontend deve usar VITE_API_URL=/api para que as chamadas HTTP
// passem pelo Vite e sejam encaminhadas ao Spring Boot em :8080.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const backendTarget =
    env.WIZEN_PROXY_TARGET?.trim() || DEFAULT_BACKEND_TARGET;
  const proxy = createBackendProxy(backendTarget);

  return {
    plugins: [react()],

    server: {
      host: "0.0.0.0",
      port: 5173,
      allowedHosts: ALLOWED_HOSTS,
      proxy,
    },

    preview: {
      host: "0.0.0.0",
      allowedHosts: ALLOWED_HOSTS,
      proxy,
    },
  };
});
