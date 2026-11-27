import type { Component } from "../core/Component";
import { findElements } from "../core/dom";

/** Abre/cierra el menú en pantallas chicas. Única responsabilidad: el estado del menú. */
export class MobileMenu implements Component {
  private static readonly OPEN_CLASS = "is-open";

  constructor(
    private readonly container: HTMLElement,
    private readonly toggle: HTMLButtonElement,
    private readonly panel: HTMLElement,
  ) {}

  init(): void {
    this.toggle.addEventListener("click", () => this.setOpen(!this.isOpen()));
    findElements<HTMLAnchorElement>("a", this.panel).forEach((link) =>
      link.addEventListener("click", () => this.setOpen(false)),
    );
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") this.setOpen(false);
    });
  }

  private isOpen(): boolean {
    return this.container.classList.contains(MobileMenu.OPEN_CLASS);
  }

  private setOpen(open: boolean): void {
    this.container.classList.toggle(MobileMenu.OPEN_CLASS, open);
    this.toggle.setAttribute("aria-expanded", String(open));
    this.toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }
}
