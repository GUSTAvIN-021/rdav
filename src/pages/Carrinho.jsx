import { useNavigate } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

import { useCart } from "../contexts/CartContext";

export default function Carrinho() {
  const navigate = useNavigate();

  const {
    cart,
    totalPrice,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <h1 className="section-title">
            Seu Carrinho
          </h1>

          {cart.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                marginTop: "40px",
              }}
            >
              <h3>Carrinho vazio</h3>

              <p
                style={{
                  color: "var(--text-light)",
                  marginTop: "10px",
                }}
              >
                Adicione produtos para continuar.
              </p>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="cart-item"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div>
                    <h3>{item.name}</h3>

                    <p>
                      R$ {item.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="cart-controls">
                    <button
                      onClick={() =>
                        decreaseQuantity(
                          item.id
                        )
                      }
                    >
                      -
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(
                          item.id
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="btn btn-secondary"
                    onClick={() =>
                      removeFromCart(
                        item.id
                      )
                    }
                  >
                    Remover
                  </button>
                </div>
              ))}

              <div className="cart-total">
                <h2>
                  Total: R${" "}
                  {totalPrice.toFixed(2)}
                </h2>

                <button
                  className="btn btn-primary checkout-btn"
                  onClick={() =>
                    navigate("/checkout")
                  }
                >
                  Finalizar Pedido
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}