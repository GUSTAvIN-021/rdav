import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

import "../styles/header.css";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          RDAV
        </Link>

        <nav className="nav">
          <Link to="/">Início</Link>

          <Link to="/loja">
            Loja
          </Link>

          <Link
            to="/carrinho"
            className="cart-button"
          >
            <ShoppingCart size={22} />

            {totalItems > 0 && (
              <span className="cart-badge">
                {totalItems}
              </span>
            )}
          </Link>

          <button className="btn btn-primary login-btn">
            Entrar
          </button>
        </nav>
      </div>
    </header>
  );
}