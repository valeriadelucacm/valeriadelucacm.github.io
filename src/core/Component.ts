/**
 * Contrato mínimo de cualquier módulo de interfaz.
 * main.ts solo conoce esta interfaz, no las clases concretas (Inversión de Dependencias).
 */
export interface Component {
  init(): void;
}
