import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { CartProvider } from "./contexts/CartContext";

import "./styles/global.css";
import "./styles/hero.css";
import "./styles/product-card.css";
import "./styles/footer.css";
import "./styles/home.css";
import "./styles/product-page.css";
import "./styles/cart.css";
import "./styles/checkout.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <CartProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </CartProvider>
);