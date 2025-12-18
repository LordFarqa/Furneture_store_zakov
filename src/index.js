import React from "react";
import ReactDOM from "react-dom/client";
import "./app/styles/index.css";

import { App } from "./app";
import { StoreProvider } from "./app/providers/StoreProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </React.StrictMode>
);
