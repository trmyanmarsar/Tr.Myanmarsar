import React from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "sonner";
import Home from "./Home";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Home />
    <Toaster position="bottom-right" richColors closeButton />
  </React.StrictMode>,
);
