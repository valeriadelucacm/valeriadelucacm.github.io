import type { Component } from "../../core/Component";
import type { ContactRequestMapper } from "./ContactRequestMapper";
import { contactMessages } from "./messages";
import type { BusyView, ContactSubmitter, FieldErrorView, SpamGuard, StatusView } from "./ports";
import type { FormValidator } from "./validation/FormValidator";

export interface ContactFormDependencies {
  readonly validator: FormValidator;
  readonly mapper: ContactRequestMapper;
  readonly submitter: ContactSubmitter;
  readonly spamGuard: SpamGuard;
  readonly status: StatusView;
  readonly fieldErrors: FieldErrorView;
  readonly busy: BusyView;
  readonly fallbackEmail: string;
}

/**
 * Orquesta el flujo: anti-spam → validar → mapear → enviar → mostrar resultado.
 * No valida, no envía ni pinta por sí mismo: delega en las dependencias que recibe.
 */
export class ContactFormController implements Component {
  constructor(
    private readonly form: HTMLFormElement,
    private readonly deps: ContactFormDependencies,
  ) {}

  init(): void {
    this.form.addEventListener("submit", (event) => {
      event.preventDefault();
      void this.handleSubmit();
    });
  }

  private async handleSubmit(): Promise<void> {
    const { validator, mapper, submitter, spamGuard, status, fieldErrors, busy } = this.deps;

    if (spamGuard.isSpam(this.form)) return;

    const data = new FormData(this.form);
    fieldErrors.clearErrors();
    status.clear();

    const result = validator.validate(data);
    if (!result.valid) {
      fieldErrors.markInvalid(result.invalidFields);
      status.showError(contactMessages.invalid);
      return;
    }

    busy.setBusy(true);
    try {
      const receipt = await submitter.submit(mapper.toRequest(data));
      if (receipt.kind === "sent") {
        busy.setCompleted();
        status.showSuccess(contactMessages.sent);
      } else {
        busy.setBusy(false);
        status.showSuccess(contactMessages.handedOff);
      }
    } catch (error) {
      console.error(error);
      busy.setBusy(false);
      status.showError(contactMessages.error(this.deps.fallbackEmail));
    }
  }
}
