import { useState } from "react";
import { useParams } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

import { products } from "../services/products";

import { useCart } from "../contexts/CartContext";

export default function Produto() {
  const { addToCart } = useCart();

  const { id } = useParams();

  const product = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) {
    return (
      <>
        <Header />

        <div className="container section">
          <h2>Produto não encontrado.</h2>
        </div>

        <Footer />
      </>
    );
  }

  const hasVariants = !!product.variants;

  const [selectedModel, setSelectedModel] =
    useState(
      hasVariants
        ? product.variants[0].model
        : null
    );

  const currentVariant = hasVariants
    ? product.variants.find(
        (variant) =>
          variant.model === selectedModel
      )
    : null;

  const [selectedSize, setSelectedSize] =
    useState(
      currentVariant?.sizes?.[0] || null
    );

  const displayPrice = hasVariants
    ? currentVariant.price
    : product.price;

  function handleAddToCart() {
    if (hasVariants) {
      addToCart({
        ...product,

        price: currentVariant.price,

        selectedModel,

        selectedSize,
      });

      return;
    }

    addToCart(product);
  }

  return (
    <>
      <Header />

      <section className="section">
        <div className="container product-page">
          <img
            src={product.image}
            alt={product.name}
            className="product-page-image"
          />

          <div>
            <span className="product-category">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <h2>
              R$ {displayPrice.toFixed(2)}
            </h2>

            <p>
              Produto oficial RDAV.
              Desenvolvido para campanhas
              e eventos especiais.
            </p>

            {hasVariants && (
              <>
                <div className="variant-group">
                  <h3>Modelo</h3>

                  <div className="variant-options">
                    {product.variants.map(
                      (variant) => (
                        <button
                          key={variant.model}
                          className={
                            selectedModel ===
                            variant.model
                              ? "variant-btn active"
                              : "variant-btn"
                          }
                          onClick={() => {
                            setSelectedModel(
                              variant.model
                            );

                            setSelectedSize(
                              variant.sizes[0]
                            );
                          }}
                        >
                          {variant.model}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="variant-group">
                  <h3>Tamanho</h3>

                  <div className="variant-options">
                    {currentVariant.sizes.map(
                      (size) => (
                        <button
                          key={size}
                          className={
                            selectedSize ===
                            size
                              ? "variant-btn active"
                              : "variant-btn"
                          }
                          onClick={() =>
                            setSelectedSize(size)
                          }
                        >
                          {size}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </>
            )}

            <button
              className="btn btn-primary"
              onClick={handleAddToCart}
            >
              Adicionar ao carrinho
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}