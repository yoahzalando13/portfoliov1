import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

// Au rechargement, le navigateur essaie de remettre l'ancienne position de scroll.
// Avec l'écran d'intro et les sections épinglées, on préfère repartir du haut.
if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";

// Thème jour / nuit appliqué AVANT le premier affichage (sinon flash blanc la nuit).
// Par défaut : mode nuit (le noir domine, le rouge ressort). Le choix du visiteur est mémorisé.
let savedTheme = null;
try {
  savedTheme = localStorage.getItem("theme");
} catch {
  /* stockage indisponible */
}
document.documentElement.dataset.theme = savedTheme === "light" ? "light" : "dark";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
