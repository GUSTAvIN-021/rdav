import { useState } from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

import { products } from "../services/products";

export default function Loja() {
  const [search, setSearch] = useState("");

  const normalize = (text) =>
    (text || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const term = normalize(search);
  const filteredProducts = products.filter((product) =>
    [product.name, product.category, product.campaign].some((field) =>
      normalize(field).includes(term)
    )
  );

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">

          <h1 className="section-title">
            Loja RDAV
          </h1>

          <input
            type="text"
            placeholder="Pesquisar produtos..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="search-input"
          />

          <div className="grid grid-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="empty-state">
              Nenhum produto encontrado.
            </p>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}