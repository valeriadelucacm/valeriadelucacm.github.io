import type { SiteConfig } from "../../config/site.config";
import type { Component } from "../../core/Component";
import { requireElement } from "../../core/dom";
import { ContactFormController } from "./ContactFormController";
import { ContactFormView } from "./ContactFormView";
import { ContactRequestMapper } from "./ContactRequestMapper";
import { HoneypotGuard } from "./HoneypotGuard";
import type { ContactSubmitter } from "./ports";
import { FormspreeSubmitter } from "./submitters/FormspreeSubmitter";
import { MailtoSubmitter } from "./submitters/MailtoSubmitter";
import { FormValidator } from "./validation/FormValidator";
import { EmailRule, MinSelectedRule, RequiredRule } from "./validation/rules";

/** Elige cómo enviar según la configuración: Formspree si hay endpoint, mailto si no. */
export function createSubmitter(config: SiteConfig): ContactSubmitter {
  return config.formEndpoint
    ? new FormspreeSubmitter(config.formEndpoint)
    : new MailtoSubmitter(config.contactEmail);
}

/** Reglas del formulario. Para agregar una validación, sumá una regla acá. */
export const contactRules = [
  new RequiredRule("nombre"),
  new RequiredRule("email"),
  new EmailRule("email"),
  new MinSelectedRule("servicio", 1),
  new RequiredRule("mensaje"),
];

/** Fábrica: arma el formulario con todas sus dependencias concretas. */
export function createContactForm(form: HTMLFormElement, config: SiteConfig): Component {
  const view = new ContactFormView(
    form,
    requireElement("[data-form-status]", form),
    requireElement<HTMLButtonElement>("[data-form-submit]", form),
  );

  return new ContactFormController(form, {
    validator: new FormValidator(contactRules),
    mapper: new ContactRequestMapper(),
    submitter: createSubmitter(config),
    spamGuard: new HoneypotGuard(),
    status: view,
    fieldErrors: view,
    busy: view,
    fallbackEmail: config.contactEmail,
  });
}
