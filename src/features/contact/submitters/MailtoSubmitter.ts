import type { ContactRequest, SubmissionReceipt } from "../domain/ContactRequest";
import type { ContactSubmitter } from "../ports";

/** Alternativa sin servidor: abre el cliente de mail del visitante con el mensaje armado. */
export class MailtoSubmitter implements ContactSubmitter {
  constructor(
    private readonly recipient: string,
    private readonly navigate: (url: string) => void = (url) => window.location.assign(url),
  ) {}

  async submit(request: ContactRequest): Promise<SubmissionReceipt> {
    const subject = `Consulta desde la web – ${request.name}`;
    const body = [
      `Nombre: ${request.name}`,
      `Email: ${request.email}`,
      `Marca: ${request.brand || "-"}`,
      `Instagram: ${request.instagram || "-"}`,
      `Servicios: ${request.services.join(", ")}`,
      "",
      request.message,
    ].join("\n");

    this.navigate(
      `mailto:${this.recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    );
    return { kind: "handed-off" };
  }
}
