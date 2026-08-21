import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px 40px",
        borderBottom: "1px solid #eee"
      }}
    >
      <Link to="/">
        <h2>RDAV</h2>
      </Link>

      <nav
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center"
        }}
      >
        <Link to="/">Início</Link>
        <Link to="/loja">Loja</Link>

        <Link to="/carrinho">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px"
            }}
          >
            <ShoppingCart size={22} />
            <span>{totalItems}</span>
          </div>
        </Link>
      </nav>
    </header>
  );
}