# Arquitectura

Sitio estático de una sola página. El HTML contiene el contenido y la estructura, el CSS se
divide en módulos y TypeScript agrega el comportamiento: menú, animaciones y formulario.

## Principios

1. **El contenido vive en el HTML.** La página se lee completa aunque JavaScript falle
   (las animaciones solo se activan cuando existe la clase `.js` en `<html>`).
2. **Las clases CSS son para estilo y los atributos `data-*` son ganchos para TypeScript.**
   Así un cambio de diseño no rompe la lógica.
3. **Las piezas concretas se crean en un solo lugar.** `main.ts` y `features/contact/index.ts`
   arman los objetos; el resto del código depende de interfaces.

## Módulos TypeScript

```
src/
├── main.ts                       Composition root: crea los componentes y llama init()
├── config/site.config.ts         Lee VITE_FORM_ENDPOINT y VITE_CONTACT_EMAIL
├── core/
│   ├── Component.ts              interface Component { init(): void }
│   └── dom.ts                    requireElement / findElements tipados
├── ui/
│   ├── MobileMenu.ts             Abre y cierra el menú (Escape, clic en enlace)
│   ├── ScrollReveal.ts           Animación al entrar en pantalla (IntersectionObserver)
│   └── CurrentYear.ts            Año del footer
└── features/contact/
    ├── index.ts                  Fábrica: arma el formulario y elige cómo se envía
    ├── ContactFormController.ts  Flujo: anti-spam → validar → mapear → enviar → informar
    ├── ContactFormView.ts        Único módulo que pinta estados en el DOM
    ├── ContactRequestMapper.ts   FormData → ContactRequest
    ├── HoneypotGuard.ts          Anti-spam con campo oculto
    ├── messages.ts               Textos visibles
    ├── ports.ts                  Interfaces: ContactSubmitter, SpamGuard, StatusView,
    │                             FieldErrorView, BusyView
    ├── domain/ContactRequest.ts  Modelo de la consulta y resultado del envío
    ├── submitters/               FormspreeSubmitter · MailtoSubmitter
    └── validation/               ValidationRule · rules (Required, Email, MinSelected) · FormValidator
```

### Flujo del formulario

```
submit ─► SpamGuard ─► FormValidator ─► ContactRequestMapper ─► ContactSubmitter
               │              │                                        │
               └── (spam: ignora)   └── FieldErrorView + StatusView          └── BusyView + StatusView
```

## SOLID aplicado

| Principio | Dónde se aplica |
| --- | --- |
| **S** · Responsabilidad única | Cada clase hace una sola cosa: `FormValidator` valida, `ContactFormView` pinta, `MailtoSubmitter` envía y `ContactFormController` solo coordina. |
| **O** · Abierto/Cerrado | Para sumar una validación se crea una clase que implemente `ValidationRule` y se agrega a `contactRules`, sin tocar el validador. Para sumar otro canal de envío (EmailJS, una API propia) se implementa `ContactSubmitter`. |
| **L** · Sustitución de Liskov | `FormspreeSubmitter` y `MailtoSubmitter` cumplen el mismo contrato y devuelven un `SubmissionReceipt`, así que el controlador funciona igual con cualquiera de los dos. |
| **I** · Segregación de interfaces | La vista se expone con tres interfaces chicas (`StatusView`, `FieldErrorView`, `BusyView`) en lugar de una sola grande. |
| **D** · Inversión de dependencias | `ContactFormController` recibe abstracciones por constructor y nunca crea clases concretas. Las dependencias externas (`fetch`, `window.location`, `Date`) también se inyectan, lo que permite probar cada módulo de forma aislada. |

## CSS

```
src/styles/
├── main.css              Índice: importa todo en orden
├── base/                 tokens (colores, fuentes) · reset · typography · motion · responsive
├── components/           button · decorations (cinta, sticker, notas, estrellas) · social (redes)
└── sections/             nav · hero · marquee · about · services · cases ·
                          testimonials · contact · footer
```

- **Tokens:** los colores de la identidad visual son variables en `base/tokens.css`
  (`--terracota`, `--malva`, `--rosa`, `--crema`, `--negro`).
- **Nombres:** se usa la convención BEM (`bloque__elemento--modificador`).
- **Orden:** base → componentes → secciones → responsive, para que cada capa pueda
  sobrescribir a la anterior.

## Agregar una sección nueva

1. Agregar el marcado en `index.html` (con `class="… reveal" data-reveal` si se quiere animar).
2. Crear `src/styles/sections/<nombre>.css` e importarlo en `main.css`.
3. Si necesita comportamiento, crear una clase en `src/ui/` que implemente `Component`
   y registrarla en `main.ts`.
