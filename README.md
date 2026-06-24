# Sileo React Demo

Demo minima y funcional de [sileo](https://github.com/hiaaryan/sileo), una
libreria de toasts/notificaciones para React con fisica de resortes y morphing
SVG. Bonito por defecto y zero-config.

## Que demuestra

El patron central de sileo: un unico `<Toaster />` montado en el root, y un
objeto `sileo` con metodos que disparas desde cualquier parte de la app. Cada
metodo infiere el tipo (color/badge) del toast:

```tsx
import { sileo, Toaster } from "sileo";
import "sileo/styles.css";

sileo.success({ title: "Guardado", description: "Todo OK" });
sileo.error({ title: "Fallo la peticion" });
```

Esta demo cubre:

- Los seis tipos: `success`, `error`, `warning`, `info`, `action` y el base `show`.
- **Toast con accion** (`sileo.action`): incluye un boton con su propio `onClick`
  (patron deshacer/undo).
- **Toast de promesa** (`sileo.promise`): encadena `loading -> success | error`
  segun como resuelva una promesa.
- Selector de **posicion** (6 posiciones) y **tema** (`light` / `dark` /
  `system`), que el `<Toaster />` toma como defaults.

## API en una mirada

```ts
sileo.show(opts)      // toast generico
sileo.success(opts)
sileo.error(opts)
sileo.warning(opts)
sileo.info(opts)
sileo.action(opts)    // opts.button = { title, onClick }
sileo.promise(promise, { loading, success, error })
sileo.dismiss(id)     // cada metodo retorna un id string
sileo.clear(position?)
```

Opciones (`SileoOptions`): `title`, `description`, `type`, `position`,
`duration`, `icon`, `styles`, `fill`, `roundness`, `autopilot`, `button`.

## Gotcha: importar el CSS

sileo expone su CSS como subpath aparte (`sileo/styles.css`). Si lo olvidas, los
toasts se montan **sin estilos** (sin la fisica visual ni el morphing). Importalo
una vez en el entry (ver `src/main.tsx`):

```ts
import "sileo/styles.css";
```

## Stack

- Vite 6
- React 19 + TypeScript (modo estricto)
- sileo 0.1.5 (peer: React >= 18)

## Como correr

Requiere [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

Abre la URL que imprime Vite (por defecto http://localhost:5173).

Para el build de produccion:

```sh
pnpm build
pnpm preview
```

## Estructura

```
.
|- index.html
|- package.json
|- vite.config.ts
|- tsconfig.json
|- tsconfig.app.json
|- tsconfig.node.json
|- src/
   |- main.tsx        Entry de React + import del CSS de sileo
   |- App.tsx         Panel de disparadores (los 6 tipos + promise + action)
   |- index.css       Estilos del layout de la demo
   |- vite-env.d.ts
```

## Licencia

MIT. Ver [LICENSE](./LICENSE).
