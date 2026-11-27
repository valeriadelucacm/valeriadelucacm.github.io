import type { Component } from "../core/Component";

/** Escribe el año actual (para el © del footer). */
export class CurrentYear implements Component {
  constructor(
    private readonly targets: readonly HTMLElement[],
    private readonly now: () => Date = () => new Date(),
  ) {}

  init(): void {
    const year = String(this.now().getFullYear());
    this.targets.forEach((el) => (el.textContent = year));
  }
}
