/** Utilidades de DOM tipadas. Fallan con un mensaje claro si falta un elemento obligatorio. */

export function requireElement<T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document,
): T {
  const element = root.querySelector<T>(selector);
  if (!element) {
    throw new Error(`No se encontró el elemento requerido: ${selector}`);
  }
  return element;
}

export function findElements<T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document,
): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}
