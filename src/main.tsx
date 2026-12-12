import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/index.css";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/typography.css";
import "./styles/components.css";
import "./styles/refresh.css";
import "./styles/polish.css";
import "./styles/redesign.css";
import "./styles/design-fixes.css";
import "./lib/supabase";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
