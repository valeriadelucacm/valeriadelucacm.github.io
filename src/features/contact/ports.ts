/**
 * Puertos (interfaces) del formulario de contacto.
 * El controlador depende SOLO de estas abstracciones (Inversión de Dependencias),
 * y cada una es pequeña y específica (Segregación de Interfaces).
 */
import type { ContactRequest, SubmissionReceipt } from "./domain/ContactRequest";

/** Envía una consulta. Cualquier implementación debe poder reemplazar a otra (Liskov). */
export interface ContactSubmitter {
  submit(request: ContactRequest): Promise<SubmissionReceipt>;
}

/** Decide si un envío parece spam. */
export interface SpamGuard {
  isSpam(form: HTMLFormElement): boolean;
}

/** Muestra mensajes de estado al usuario. */
export interface StatusView {
  showSuccess(message: string): void;
  showError(message: string): void;
  clear(): void;
}

/** Marca y desmarca campos con error. */
export interface FieldErrorView {
  markInvalid(fieldNames: readonly string[]): void;
  clearErrors(): void;
}

/** Refleja el estado "enviando" / "enviado" del formulario. */
export interface BusyView {
  setBusy(busy: boolean): void;
  setCompleted(): void;
}
