import { Link } from "react-router-dom";

import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

import { products } from "../services/products";

import InfinitamenteMais from "../assets/infinitamente.mais.jpeg";

export default function Home() {
  return (
    <>
      <Header />

      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="hero-badge">
              AGOSTO • MÊS DOS JOVENS
            </span>

            <h1>
              INFINITAMENTE MAIS
            </h1>

            <p className="hero-verse">
              Àquele que é poderoso para fazer
              infinitamente mais do que tudo quanto
              pedimos ou pensamos, segundo o poder
              que em nós opera.
            </p>

            <p className="hero-reference">
              EFÉSIOS 3:20
            </p>

            <div className="hero-actions">
              <a
                href="#produtos"
                className="btn btn-primary"
              >
                Ver Coleção
              </a>

              <Link
                to="/loja"
                className="btn btn-secondary"
              >
                Comprar Agora
              </Link>
            </div>
          </div>

          <div className="hero-image">
            <img
              src={InfinitamenteMais}
              alt="Camisa Infinitamente Mais"
            />
          </div>
        </div>
      </section>

      <section
        className="section"
        id="produtos"
      >
        <div className="container">
          <h2 className="section-title">
            Coleção Infinitamente Mais
          </h2>

          <p className="section-subtitle">
            Camisas e acessórios exclusivos da
            campanha de Agosto dos Jovens.
          </p>

          <div className="grid grid-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="about-rdav">
        <div className="container">
          <div className="about-card">
            <h2>O que é a RDAV?</h2>

            <p>
              A RDAV é a loja oficial dos jovens e
              adolescentes da igreja, criada para
              disponibilizar produtos exclusivos das
              campanhas, congressos, eventos e ações
              especiais realizadas ao longo do ano.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}