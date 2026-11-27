/** Una regla valida un único campo. Para sumar validaciones se crean reglas nuevas, sin tocar las existentes (Abierto/Cerrado). */
export interface ValidationRule {
  readonly field: string;
  isValid(data: FormData): boolean;
}
