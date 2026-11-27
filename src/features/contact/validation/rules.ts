import type { ValidationRule } from "./ValidationRule";

const textOf = (data: FormData, field: string): string => {
  const value = data.get(field);
  return typeof value === "string" ? value.trim() : "";
};

/** El campo no puede estar vacío. */
export class RequiredRule implements ValidationRule {
  constructor(readonly field: string) {}

  isValid(data: FormData): boolean {
    return textOf(data, this.field).length > 0;
  }
}

/** El campo debe tener formato de email. */
export class EmailRule implements ValidationRule {
  private static readonly PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  constructor(readonly field: string) {}

  isValid(data: FormData): boolean {
    return EmailRule.PATTERN.test(textOf(data, this.field));
  }
}

/** Se debe elegir al menos `min` opciones (checkboxes con el mismo name). */
export class MinSelectedRule implements ValidationRule {
  constructor(
    readonly field: string,
    private readonly min = 1,
  ) {}

  isValid(data: FormData): boolean {
    return data.getAll(this.field).length >= this.min;
  }
}
