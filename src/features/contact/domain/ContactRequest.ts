/** Datos de una consulta, independientes de cómo se capturan o se envían. */
export interface ContactRequest {
  readonly name: string;
  readonly email: string;
  readonly brand: string;
  readonly instagram: string;
  readonly services: readonly string[];
  readonly message: string;
}

/**
 * Resultado de un envío.
 * - "sent": el mensaje llegó al servicio (ej. Formspree).
 * - "handed-off": se delegó a otra app (ej. el cliente de mail del visitante).
 */
export type SubmissionReceipt = { readonly kind: "sent" } | { readonly kind: "handed-off" };
