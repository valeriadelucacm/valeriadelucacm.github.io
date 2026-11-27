import type { SpamGuard } from "./ports";

/** Anti-spam simple: un campo oculto que las personas no completan, pero los bots sí. */
export class HoneypotGuard implements SpamGuard {
  constructor(private readonly fieldName = "_gotcha") {}

  isSpam(form: HTMLFormElement): boolean {
    const field = form.elements.namedItem(this.fieldName);
    return field instanceof HTMLInputElement && field.value.trim() !== "";
  }
}
