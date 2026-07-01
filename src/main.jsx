import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      {" "}
      {/* Step 1: BrowserRouter provides routing context for the whole app so navigation and URL changes work. */}
      <App />
    </BrowserRouter>
  </StrictMode>,
);
