import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import "@/styles/global.scss";
import { CartProvider } from "@/context/CartContext";
import { MusicUIProvider } from "@/context/MusicUIContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <MusicUIProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </MusicUIProvider>
    </BrowserRouter>
  </StrictMode>
);
