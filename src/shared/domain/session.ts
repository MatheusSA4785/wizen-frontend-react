/** Papéis oficiais publicados pelo backend `Cargo`. */
export type Cargo = "ADMIN" | "TECNICO" | "USER" | "CLIENTE";

/** Estados operacionais publicados pelo backend `AccountStatus`. */
export type AccountStatus =
  | "ACTIVE"
  | "PENDING_PASSWORD_CHANGE"
  | "CREDENTIALS_REVOKED"
  | "DISABLED";

/** Projeção compartilhada de `UsuarioSessaoResponse`. */
export type PerfilSessaoCompartilhado = {
  id: number;
  nomeCompleto: string;
  email: string;
  cargo: Cargo;
  accountStatus?: AccountStatus | null;
  mustChangePassword?: boolean;
};
