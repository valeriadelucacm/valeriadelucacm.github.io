import type { ContactRequest, SubmissionReceipt } from "../domain/ContactRequest";
import type { ContactSubmitter } from "../ports";

/** Envía la consulta a un formulario de Formspree (https://formspree.io). */
export class FormspreeSubmitter implements ContactSubmitter {
  constructor(
    private readonly endpoint: string,
    private readonly fetchFn: typeof fetch = (...args) => fetch(...args),
  ) {}

  async submit(request: ContactRequest): Promise<SubmissionReceipt> {
    const response = await this.fetchFn(this.endpoint, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: request.name,
        email: request.email,
        marca: request.brand,
        instagram: request.instagram,
        servicios: request.services.join(", "),
        mensaje: request.message,
        _replyto: request.email,
        _subject: `Consulta desde la web – ${request.name}`,
      }),
    });

    if (!response.ok) {
      throw new Error(`Formspree respondió ${response.status}`);
    }
    return { kind: "sent" };
  }
}
