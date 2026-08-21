import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const displayPrice =
    product.price ||
    product.variants?.[0]?.price ||
    0;

  function handleProductAction() {
    // Produtos com variações precisam
    // passar pela página do produto
    if (product.variants) {
      navigate(`/produto/${product.id}`);
      return;
    }

    // Produtos sem variações podem
    // ser adicionados diretamente
    addToCart(product);
  }

  return (
    <div className="card product-card">
      <Link to={`/produto/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
      </Link>

      <div className="product-content">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="product-price">
          R$ {displayPrice.toFixed(2)}
        </p>

        <button
          type="button"
          className="btn btn-primary"
          onClick={handleProductAction}
        >
          {product.variants
            ? "Ver opções"
            : "Adicionar ao carrinho"}
        </button>
      </div>
    </div>
  );
}