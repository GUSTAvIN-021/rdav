import { Link, useNavigate } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

import { useCart, variantLabel } from "../contexts/CartContext";
import { formatPrice } from "../config";

export default function Carrinho() {
  const navigate = useNavigate();
  const { cart, totalPrice, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <h1 className="section-title">Seu Carrinho</h1>

          {cart.length === 0 ? (
            <div className="empty-state">
              <h3>Carrinho vazio</h3>
              <p>Adicione produtos para continuar.</p>
              <Link to="/loja" className="btn btn-primary">Ver produtos</Link>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.cartKey} className="cart-item">
                  <img src={item.image} alt={item.name} />

                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    {variantLabel(item) && <small>{variantLabel(item)}</small>}
                    <p>{formatPrice(item.price)} cada</p>
                  </div>

                  <div className="cart-controls">
                    <button type="button" aria-label="Diminuir" onClick={() => decreaseQuantity(item.cartKey)}>-</button>
                    <span>{item.quantity}</span>
                    <button type="button" aria-label="Aumentar" onClick={() => increaseQuantity(item.cartKey)}>+</button>
                  </div>

                  <strong className="cart-subtotal">{formatPrice(item.price * item.quantity)}</strong>

                  <button type="button" className="btn btn-secondary" onClick={() => removeFromCart(item.cartKey)}>
                    Remover
                  </button>
                </div>
              ))}

              <div className="cart-total">
                <h2>Total: {formatPrice(totalPrice)}</h2>
                <button className="btn btn-primary checkout-btn" onClick={() => navigate("/checkout")}>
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
