/** Textos que ve el usuario. Centralizados para editarlos sin tocar la lógica. */
export const contactMessages = {
  invalid: "Revisá los campos marcados, porfa ✦",
  sending: "Enviando…",
  submit: "Enviar mensaje ✦",
  sent: "¡Gracias! Recibí tu mensaje y te respondo muy pronto ♡",
  sentButton: "Mensaje enviado ✓",
  handedOff: "Se abrió tu app de mail con el mensaje listo para enviar ✉️",
  error: (email: string) => `Ups, algo falló. Escribime directo a ${email}`,
} as const;
