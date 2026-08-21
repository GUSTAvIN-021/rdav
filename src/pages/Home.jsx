import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

import { products } from "../services/products";

export default function Home() {
  return (
    <>
      <Header />

      <section className="hero">
        <div className="container hero-content">
          <div>
            <span className="hero-badge">
              AGOSTO • MÊS DOS JOVENS
            </span>

            <h1>
              Produtos que fazem parte da nossa
              história.
            </h1>

            <p>
              Conheça os produtos oficiais da
              campanha RDAV.
            </p>

            <button className="btn btn-primary">
              Ver produtos
            </button>
          </div>

          <img
            src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200"
            alt="Campanha"
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">
            Produtos em destaque
          </h2>

          <p className="section-subtitle">
            Os produtos mais procurados da RDAV.
          </p>

          <div className="grid grid-4">
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>
        <Footer />
    </>
    
  );
}