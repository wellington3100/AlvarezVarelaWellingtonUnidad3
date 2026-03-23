import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Crear root
const root = ReactDOM.createRoot(document.getElementById("root"));

// Renderizar App
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);