/**
 * Punto de entrada (composition root): acá, y solo acá, se crean las piezas concretas
 * y se conectan. El resto del código depende de interfaces.
 */
import "./styles/main.css";

import { siteConfig } from "./config/site.config";
import type { Component } from "./core/Component";
import { findElements, requireElement } from "./core/dom";
import { createContactForm } from "./features/contact";
import { CurrentYear } from "./ui/CurrentYear";
import { MobileMenu } from "./ui/MobileMenu";
import { ScrollReveal } from "./ui/ScrollReveal";

document.documentElement.classList.add("js");

const components: Component[] = [
  new MobileMenu(
    requireElement("[data-menu]"),
    requireElement<HTMLButtonElement>("[data-menu-toggle]"),
    requireElement("[data-menu-panel]"),
  ),
  new ScrollReveal(findElements("[data-reveal]")),
  new CurrentYear(findElements("[data-current-year]")),
  createContactForm(requireElement<HTMLFormElement>("[data-contact-form]"), siteConfig),
];

components.forEach((component) => component.init());
