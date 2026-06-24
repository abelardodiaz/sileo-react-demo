import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// El CSS de sileo se exporta como subpath aparte. Sin esto, los toasts
// se renderizan sin estilos (ni fisica visual ni morphing).
import "sileo/styles.css";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
