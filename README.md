# Valeria Deluca · Sitio web

Portfolio y formulario de contacto de **Valeria Deluca**, Estratega de Contenido & Social Media.

**Stack:** HTML · CSS modular · TypeScript · [Vite](https://vite.dev) · GitHub Pages

---

## Requisitos

- [Node.js](https://nodejs.org) 20 o superior (incluye `npm`)

## Uso

```bash
npm install        # instala dependencias (solo la primera vez)
npm run dev        # servidor local con recarga en vivo → http://localhost:5173
npm run build      # verifica tipos y genera la versión final en /dist
npm run preview    # sirve /dist para revisarlo antes de publicar
```

## Estructura

```
├── index.html              # Contenido y estructura de la página
├── public/assets/          # Fotos, capturas de casos y favicon
├── src/
│   ├── main.ts             # Punto de entrada: crea y conecta los módulos
│   ├── config/             # Configuración (endpoint del formulario, email)
│   ├── core/               # Contratos y utilidades compartidas
│   ├── ui/                 # Menú mobile, animaciones, año del footer
│   ├── features/contact/   # Formulario de contacto (validación + envío)
│   └── styles/             # CSS: base · components · sections
├── docs/ARQUITECTURA.md    # Diseño del código y principios SOLID
└── .github/workflows/      # Publicación automática en GitHub Pages
```

Detalle del diseño: [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md).

## Tareas comunes

| Quiero…                         | Dónde                                                   |
| ------------------------------- | ------------------------------------------------------- |
| Cambiar textos, casos o testimonios | `index.html`                                         |
| Cambiar colores o tipografías   | `src/styles/base/tokens.css`                            |
| Cambiar fotos                   | `public/assets/` (mismo nombre de archivo)              |
| Cambiar mensajes del formulario | `src/features/contact/messages.ts`                      |
| Agregar una validación          | `src/features/contact/validation/rules.ts` + `index.ts` |

## Formulario de contacto

Los mensajes llegan por email a través de [Formspree](https://formspree.io). La URL del formulario está en
`src/config/site.config.ts` (es pública, no es una clave).

- **Usar otro formulario:** cambiar esa URL (y el `action` del formulario en `index.html`, que es el respaldo sin JavaScript), o definir `VITE_FORM_ENDPOINT` (local: copiar `.env.example` como
  `.env`; GitHub: *Settings → Secrets and variables → Actions → Variables*).
- **Sin Formspree:** dejar `formEndpoint` en `""` y el botón abre el cliente de mail del visitante.

## Publicación

Cada `push` a la rama `main` compila y publica el sitio en **GitHub Pages** (hosting gratuito)
mediante `.github/workflows/deploy.yml`.

Configuración única en GitHub: *Settings → Pages → Source: **GitHub Actions***.

- Repositorio llamado `<usuario>.github.io` → el sitio queda en `https://<usuario>.github.io`
- Cualquier otro nombre → `https://<usuario>.github.io/<repositorio>`
- Dominio propio (ej. `valeriadeluca.com`, se compra aparte): *Settings → Pages → Custom domain*

## Tipografía

El manual de marca usa **angle** para títulos; la web usa **Playfair Display** como alternativa.
Para usar angle, agregar `angle.woff2` (con licencia web) en `public/assets/fonts/` y declararla con
`@font-face` en `src/styles/base/tokens.css`. La variable `--serif` ya la prioriza.
