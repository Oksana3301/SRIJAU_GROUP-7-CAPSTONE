// main.jsx — Vite entry point for the Srijau prototype.
//
// IMPORTANT: ES-module imports are evaluated top-to-bottom in order. `globals`
// MUST come first so `window.React` and the bare hooks exist before any
// prototype file evaluates. The remaining imports preserve the exact load
// order from the original Srijau Green Jobs.html. Each prototype file runs for
// its side effect: it defines components/data and hangs them off `window`.
import "./globals.js";

import "./styles.css";

import "./tweaks-panel.jsx";
import "./data.jsx";
import "./components.jsx";
import "./impact.jsx";
import "./screens.jsx";
import "./bidang.jsx";
import "./insight.jsx";
import "./expertshare.jsx";
import "./journey_layers.jsx";
import "./landing.jsx";
import "./tiers.jsx";
import "./journey2.jsx";
import "./assist.jsx";
import "./mentor.jsx";
import "./ops.jsx";
import "./survey.jsx";
import "./mentor_raport.jsx";
import "./ecopulse.jsx";
import "./app.jsx";

import { createRoot } from "react-dom/client";

// app.jsx published the root component as window.App.
const App = window.App;
const root = createRoot(document.getElementById("root"));
root.render(React.createElement(App));
