import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { formatPrice } from "../config";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const prices = product.variants
    ? product.variants.map((v) => v.price)
    : [product.price || 0];
  const displayPrice = Math.min(...prices);
  const hasRange = new Set(prices).size > 1;

  function handleProductAction() {
    if (product.variants) {
      navigate(`/produto/${product.id}`);
      return;
    }

    addToCart(product);
  }

  return (
    <div className="card product-card">

      {product.campaign && (
        <div className="product-badge">
          {product.campaign}
        </div>
      )}

      <Link to={`/produto/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
      </Link>

      <div className="product-content">

        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="product-price">
          {hasRange && "A partir de "}
          {formatPrice(displayPrice)}
        </p>

        <button
          type="button"
          className="btn btn-primary product-button"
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