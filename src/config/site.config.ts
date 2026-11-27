/**
 * Configuración del sitio. Los valores sensibles al entorno se leen de variables
 * VITE_* (ver `.env.example`), con valores por defecto seguros.
 */
export interface SiteConfig {
  /** URL del formulario de Formspree (es pública, no es una clave). Vacío = se usa mailto como alternativa. */
  readonly formEndpoint: string;
  /** Email que recibe las consultas cuando se usa mailto. */
  readonly contactEmail: string;
}

export const siteConfig: SiteConfig = {
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT?.trim() || "https://formspree.io/f/meagpnzd",
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL?.trim() || "valeriadeluca421@gmail.com",
};
