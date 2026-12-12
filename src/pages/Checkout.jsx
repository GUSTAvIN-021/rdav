import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

import { useCart, variantLabel } from "../contexts/CartContext";
import { createOrder } from "../services/orderService";
import { formatPrice } from "../config";

function maskPhone(value) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();

  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [observacao, setObservacao] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (nome.trim().split(/\s+/).length < 2) {
      setError("Informe seu nome e sobrenome.");
      return;
    }
    if (whatsapp.replace(/\D/g, "").length < 10) {
      setError("Informe um WhatsApp válido com DDD.");
      return;
    }

    setSending(true);
    const order = await createOrder({
      nome: nome.trim(),
      whatsapp,
      observacao: observacao.trim(),
      cart,
      totalPrice,
    });

    clearCart();
    navigate("/pedido-sucesso", { state: order });
  }

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <h1 className="section-title">Finalizar Pedido</h1>

          {cart.length === 0 ? (
            <div className="empty-state">
              <h3>Seu carrinho está vazio.</h3>
              <Link to="/loja" className="btn btn-primary">Ver produtos</Link>
            </div>
          ) : (
            <div className="checkout-layout">
              <form className="checkout-form" onSubmit={handleSubmit} noValidate>
                <label>
                  Nome completo
                  <input type="text" autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} />
                </label>

                <label>
                  WhatsApp
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="(21) 99999-9999"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(maskPhone(e.target.value))}
                  />
                </label>

                <label>
                  Observações (opcional)
                  <textarea rows="4" placeholder="Ex.: retirar no culto de domingo" value={observacao} onChange={(e) => setObservacao(e.target.value)} />
                </label>

                {error && <p className="form-error">{error}</p>}

                <button type="submit" className="btn btn-primary" disabled={sending}>
                  {sending ? "Enviando..." : "Enviar Pedido"}
                </button>
              </form>

              <div className="card checkout-summary">
                <h2>Resumo do Pedido</h2>

                {cart.map((item) => (
                  <div key={item.cartKey} className="summary-row">
                    <div>
                      {item.name}
                      <br />
                      <small>
                        {variantLabel(item) && `${variantLabel(item)} • `}Qtd: {item.quantity}
                      </small>
                    </div>
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                  </div>
                ))}

                <hr />
                <h3>Total: {formatPrice(totalPrice)}</h3>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
