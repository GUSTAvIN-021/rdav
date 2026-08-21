import { Link, useLocation } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

export default function PedidoSucesso() {
  const { state } = useLocation();

  if (!state) {
    return (
      <>
        <Header />

        <section className="section">
          <div className="container">
            <h1>Pedido não encontrado.</h1>
          </div>
        </section>

        <Footer />
      </>
    );
  }

  const {
    orderNumber,
    nome,
    whatsapp,
    cart,
    totalPrice,
  } = state;

  const whatsappNumber =
    "5521997378817"; // trocar depois por configuração

  const message = `
Olá!

Gostaria de confirmar meu pedido no RDAV.

Pedido: ${orderNumber}

${cart
  .map(
    (item) =>
      `• ${item.quantity}x ${item.name}`
  )
  .join("\n")}

Total: R$ ${totalPrice.toFixed(2)}

Nome: ${nome}
WhatsApp: ${whatsapp}
`;

  const whatsappUrl =
    `https://wa.me/${whatsappNumber}?text=` +
    encodeURIComponent(message);

  return (
    <>
      <Header />

      <section className="section">
        <div
          className="container"
          style={{
            maxWidth: "700px",
          }}
        >
          <h1
            style={{
              textAlign: "center",
              marginBottom: "20px",
            }}
          >
            🎉 Pedido Recebido!
          </h1>

          <div
            className="card"
            style={{
              padding: "30px",
            }}
          >
            <h2>
              Pedido #{orderNumber}
            </h2>

            <br />

            <p>
              <strong>Nome:</strong>{" "}
              {nome}
            </p>

            <p>
              <strong>WhatsApp:</strong>{" "}
              {whatsapp}
            </p>

            <br />

            <h3>Produtos</h3>

            {cart.map((item) => (
              <p key={item.id}>
                {item.quantity}x{" "}
                {item.name}
              </p>
            ))}

            <br />

            <h3>
              Total: R${" "}
              {totalPrice.toFixed(2)}
            </h3>

            <br />

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Confirmar pelo WhatsApp
            </a>

            <br />
            <br />

            <Link
              to="/"
              className="btn btn-secondary"
            >
              Voltar para a Loja
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}