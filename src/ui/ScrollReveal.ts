import type { Component } from "../core/Component";

/** Muestra con animación los elementos a medida que entran en pantalla. */
export class ScrollReveal implements Component {
  private static readonly VISIBLE_CLASS = "is-visible";

  constructor(
    private readonly elements: readonly HTMLElement[],
    private readonly options: IntersectionObserverInit = { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  ) {}

  init(): void {
    if (!("IntersectionObserver" in window)) {
      this.elements.forEach((el) => this.show(el));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry) => {
          this.show(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        });
    }, this.options);

    this.elements.forEach((el) => observer.observe(el));
  }

  private show(element: HTMLElement): void {
    element.classList.add(ScrollReveal.VISIBLE_CLASS);
  }
}
