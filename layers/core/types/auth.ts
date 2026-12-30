export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "trainee";
  mustChangePassword: boolean;
}

export interface ApiFailure {
  code: string;
  fieldErrors?: Record<string, string>;
}

export type AuthResult = { ok: true } | ({ ok: false } & ApiFailure);
