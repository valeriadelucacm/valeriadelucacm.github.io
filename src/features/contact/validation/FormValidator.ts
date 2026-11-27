import type { ValidationRule } from "./ValidationRule";

export interface ValidationResult {
  readonly valid: boolean;
  readonly invalidFields: readonly string[];
}

/** Aplica un conjunto de reglas y devuelve qué campos fallaron. No sabe nada del DOM. */
export class FormValidator {
  constructor(private readonly rules: readonly ValidationRule[]) {}

  validate(data: FormData): ValidationResult {
    const invalidFields = [
      ...new Set(this.rules.filter((rule) => !rule.isValid(data)).map((rule) => rule.field)),
    ];
    return { valid: invalidFields.length === 0, invalidFields };
  }
}
