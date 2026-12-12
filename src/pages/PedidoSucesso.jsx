import { Link, useLocation } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

import { variantLabel } from "../contexts/CartContext";
import { buildWhatsappUrl, getLastOrder } from "../services/orderService";
import { formatPrice } from "../config";

export default function PedidoSucesso() {
  const { state } = useLocation();
  // Se a página for recarregada, recupera o último pedido salvo
  const order = state || getLastOrder();

  if (!order) {
    return (
      <>
        <Header />
        <section className="section">
          <div className="container empty-state">
            <h1>Pedido não encontrado.</h1>
            <Link to="/loja" className="btn btn-primary">Ir para a loja</Link>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <section className="section">
        <div className="container" style={{ maxWidth: 700 }}>
          <h1 style={{ textAlign: "center", marginBottom: 10 }}>🎉 Quase lá!</h1>
          <p className="success-hint">
            Seu pedido ainda <strong>não foi enviado</strong>. Toque no botão abaixo
            para confirmar pelo WhatsApp.
          </p>

          <div className="card" style={{ padding: 30 }}>
            <h2>Pedido #{order.orderNumber}</h2>

            <p style={{ marginTop: 15 }}><strong>Nome:</strong> {order.nome}</p>
            <p><strong>WhatsApp:</strong> {order.whatsapp}</p>
            {order.observacao && <p><strong>Observações:</strong> {order.observacao}</p>}

            <h3 style={{ marginTop: 20 }}>Produtos</h3>
            {order.cart.map((item) => (
              <p key={item.cartKey}>
                {item.quantity}x {item.name}
                {variantLabel(item) && ` (${variantLabel(item)})`} — {formatPrice(item.price * item.quantity)}
              </p>
            ))}

            <h3 style={{ marginTop: 20 }}>Total: {formatPrice(order.totalPrice)}</h3>

            <div className="success-actions">
              <a href={buildWhatsappUrl(order)} target="_blank" rel="noreferrer" className="btn btn-primary">
                Confirmar pelo WhatsApp
              </a>
              <Link to="/" className="btn btn-secondary">Voltar para a Loja</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
