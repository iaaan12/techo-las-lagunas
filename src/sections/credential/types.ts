export type CredentialRole =
  | "Voluntarix"
  | "Jefx de Cuadrilla"
  | "Monitorx"
  | "Jefx de Escuela"
  | "Logística"
  | "Intendencia"
  | "Jefatura de Trabajo"
  | "Implementadorx";

export type CredentialVariant = "obra" | "editorial" | "territorio";

export type CredentialSide = "front" | "back";

export interface CredentialData {
  firstName: string;
  lastName: string;
  role: CredentialRole;
  company?: string;
  cuadrilla?: string;
  pronouns?: string;
  photo?: string; // base64
  phrase?: string;
  variant: CredentialVariant;
  checklistProgress: number;
}

export const ROLES: CredentialRole[] = [
  "Voluntarix",
  "Jefx de Cuadrilla",
  "Monitorx",
  "Jefx de Escuela",
  "Logística",
  "Intendencia",
  "Jefatura de Trabajo",
  "Implementadorx",
];

export const VARIANT_LABELS: Record<CredentialVariant, string> = {
  obra: "Obra",
  editorial: "Editorial",
  territorio: "Territorio",
};

export const VARIANT_DESCRIPTIONS: Record<CredentialVariant, string> = {
  obra: "Amarillo, madera, industrial",
  editorial: "Minimalista, blanco, tipografía grande",
  territorio: "Collage, texturas, visual",
};

export const STORAGE_KEY = "techo-credential-data-v1";

export const DEFAULT_DATA: CredentialData = {
  firstName: "",
  lastName: "",
  role: "Voluntarix",
  company: "",
  cuadrilla: "",
  pronouns: "",
  photo: "",
  phrase: "",
  variant: "obra",
  checklistProgress: 0,
};
