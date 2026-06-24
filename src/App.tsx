import { useState } from "react";
import { sileo, Toaster, type SileoPosition } from "sileo";

const POSITIONS: SileoPosition[] = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
];

type Theme = "light" | "dark" | "system";

export default function App() {
  // El estado vive en React; sileo solo recibe la posicion/tema al disparar.
  // El Toaster es el unico punto de montaje y lee estos valores como defaults.
  const [position, setPosition] = useState<SileoPosition>("bottom-right");
  const [theme, setTheme] = useState<Theme>("system");

  // Cada metodo (success/error/...) infiere el `type` y por ende el color/badge.
  // Solo pasamos title + description; la posicion la toma del default del Toaster.
  const demos = [
    {
      label: "Success",
      run: () =>
        sileo.success({
          title: "Cambios guardados",
          description: "Tu perfil se actualizo correctamente.",
        }),
    },
    {
      label: "Error",
      run: () =>
        sileo.error({
          title: "No se pudo guardar",
          description: "Revisa tu conexion e intenta de nuevo.",
        }),
    },
    {
      label: "Warning",
      run: () =>
        sileo.warning({
          title: "Almacenamiento casi lleno",
          description: "Te queda 8% de espacio disponible.",
        }),
    },
    {
      label: "Info",
      run: () =>
        sileo.info({
          title: "Nueva version disponible",
          description: "Recarga para aplicar la actualizacion.",
        }),
    },
    {
      label: "Action",
      // `action` agrega un boton con su propio onClick (patron undo/deshacer).
      run: () =>
        sileo.action({
          title: "Elemento eliminado",
          description: "Puedes deshacer esta accion.",
          button: {
            title: "Deshacer",
            onClick: () =>
              sileo.success({ title: "Accion deshecha" }),
          },
        }),
    },
    {
      label: "Promise",
      // `promise` encadena loading -> success/error segun como resuelva la promesa.
      run: () =>
        sileo.promise(fakeRequest(), {
          loading: { title: "Sincronizando..." },
          success: (count) => ({
            title: "Sincronizado",
            description: `${count} registros actualizados.`,
          }),
          error: { title: "Fallo la sincronizacion" },
        }),
    },
  ];

  return (
    <main className="app">
      <header className="hero">
        <h1>sileo</h1>
        <p>
          Toasts con fisica y morphing SVG para React. Demo de los seis tipos,
          posicion y tema, usando la API real (<code>sileo.success</code>,{" "}
          <code>sileo.promise</code>, <code>sileo.action</code>).
        </p>
      </header>

      <section className="controls">
        <label>
          Posicion
          <select
            value={position}
            onChange={(e) => setPosition(e.target.value as SileoPosition)}
          >
            {POSITIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>

        <label>
          Tema
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as Theme)}
          >
            <option value="system">system</option>
            <option value="light">light</option>
            <option value="dark">dark</option>
          </select>
        </label>
      </section>

      <section className="grid">
        {demos.map((d) => (
          <button key={d.label} className="trigger" onClick={d.run}>
            {d.label}
          </button>
        ))}
      </section>

      <button className="clear" onClick={() => sileo.clear()}>
        Limpiar todos
      </button>

      {/* Unico punto de montaje. position/theme son los defaults para cada toast. */}
      <Toaster position={position} theme={theme} />
    </main>
  );
}

// Simula una llamada de red que resuelve con un conteo (para el toast promise).
function fakeRequest(): Promise<number> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(42), 1500),
  );
}
