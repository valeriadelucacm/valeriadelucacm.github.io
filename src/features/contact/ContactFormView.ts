import { findElements } from "../../core/dom";
import { contactMessages } from "./messages";
import type { BusyView, FieldErrorView, StatusView } from "./ports";

/** Única clase del formulario que toca el DOM para mostrar estados. */
export class ContactFormView implements StatusView, FieldErrorView, BusyView {
  private static readonly ERROR_CLASS = "has-error";

  constructor(
    private readonly form: HTMLFormElement,
    private readonly status: HTMLElement,
    private readonly submitButton: HTMLButtonElement,
  ) {}

  // StatusView
  showSuccess(message: string): void {
    this.setStatus(message, "ok");
  }

  showError(message: string): void {
    this.setStatus(message, "err");
  }

  clear(): void {
    this.setStatus("", "");
  }

  // FieldErrorView
  markInvalid(fieldNames: readonly string[]): void {
    fieldNames.forEach((name) => {
      findElements<HTMLElement>(`[name="${name}"]`, this.form).forEach((input) => {
        const field = input.closest<HTMLElement>(".field");
        field?.classList.add(ContactFormView.ERROR_CLASS);
        input.setAttribute("aria-invalid", "true");
      });
    });
    findElements<HTMLElement>("[aria-invalid='true']", this.form)[0]?.focus();
  }

  clearErrors(): void {
    findElements<HTMLElement>(`.${ContactFormView.ERROR_CLASS}`, this.form).forEach((field) =>
      field.classList.remove(ContactFormView.ERROR_CLASS),
    );
    findElements<HTMLElement>("[aria-invalid]", this.form).forEach((input) =>
      input.removeAttribute("aria-invalid"),
    );
  }

  // BusyView
  setBusy(busy: boolean): void {
    this.submitButton.disabled = busy;
    this.submitButton.textContent = busy ? contactMessages.sending : contactMessages.submit;
  }

  setCompleted(): void {
    this.form.classList.add("is-sent");
    this.submitButton.disabled = true;
    this.submitButton.textContent = contactMessages.sentButton;
  }

  private setStatus(message: string, variant: "ok" | "err" | ""): void {
    this.status.textContent = message;
    this.status.className = `form__status ${variant}`.trim();
  }
}
