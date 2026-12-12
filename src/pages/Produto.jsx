import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

import { products } from "../services/products";
import { useCart } from "../contexts/CartContext";
import { formatPrice } from "../config";

export default function Produto() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  return (
    <>
      <Header />
      {product ? (
        // key garante que a seleção reinicia ao trocar de produto
        <ProductDetails key={product.id} product={product} />
      ) : (
        <div className="container section">
          <h2>Produto não encontrado.</h2>
          <Link to="/loja" className="btn btn-secondary" style={{ marginTop: 20 }}>
            Voltar para a loja
          </Link>
        </div>
      )}
      <Footer />
    </>
  );
}

function ProductDetails({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const hasVariants = Array.isArray(product.variants) && product.variants.length > 0;

  const [selectedModel, setSelectedModel] = useState(
    hasVariants ? product.variants[0].model : null
  );
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  const currentVariant = hasVariants
    ? product.variants.find((v) => v.model === selectedModel)
    : null;

  const displayPrice = hasVariants ? currentVariant.price : product.price;

  function handleAddToCart() {
    if (hasVariants && !selectedSize) {
      setError("Escolha um tamanho.");
      return;
    }
    setError("");

    addToCart(
      hasVariants
        ? { ...product, price: currentVariant.price, selectedModel, selectedSize }
        : product,
      quantity
    );
    setAdded(true);
  }

  return (
    <section className="section">
      <div className="container product-page">
        <img src={product.image} alt={product.name} className="product-page-image" />

        <div>
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <h2>{formatPrice(displayPrice)}</h2>

          <p>
            {product.description ||
              "Produto oficial RDAV. Desenvolvido para campanhas e eventos especiais."}
          </p>

          {hasVariants && (
            <>
              <div className="variant-group">
                <h3>Modelo</h3>
                <div className="variant-options">
                  {product.variants.map((variant) => (
                    <button
                      type="button"
                      key={variant.model}
                      className={selectedModel === variant.model ? "variant-btn active" : "variant-btn"}
                      onClick={() => {
                        setSelectedModel(variant.model);
                        if (!variant.sizes.includes(selectedSize)) setSelectedSize(null);
                        setAdded(false);
                      }}
                    >
                      {variant.model} — {formatPrice(variant.price)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="variant-group">
                <h3>Tamanho</h3>
                <div className="variant-options">
                  {currentVariant.sizes.map((size) => (
                    <button
                      type="button"
                      key={size}
                      className={selectedSize === size ? "variant-btn active" : "variant-btn"}
                      onClick={() => {
                        setSelectedSize(size);
                        setError("");
                        setAdded(false);
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="variant-group">
            <h3>Quantidade</h3>
            <div className="cart-controls">
              <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="product-actions">
            <button type="button" className="btn btn-primary" onClick={handleAddToCart}>
              Adicionar ao carrinho
            </button>
            {added && (
              <button type="button" className="btn btn-secondary" onClick={() => navigate("/carrinho")}>
                Ver carrinho ✓
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
