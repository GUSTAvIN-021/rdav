import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

import { useCart } from "../contexts/CartContext";

export default function Checkout() {
  const navigate = useNavigate();

  const { cart, totalPrice } = useCart();

  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [observacao, setObservacao] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!nome.trim()) {
      alert("Informe seu nome.");
      return;
    }

    if (!whatsapp.trim()) {
      alert("Informe seu WhatsApp.");
      return;
    }

    const orderNumber =
      "RDAV-" +
      Date.now().toString().slice(-6);

    navigate("/pedido-sucesso", {
    state: {
        orderNumber,
        nome,
        whatsapp,
        observacao,
        cart,
        totalPrice,
        },
    });
  }

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">

          <h1 className="section-title">
            Finalizar Pedido
          </h1>

          {cart.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                marginTop: "40px",
              }}
            >
              <h3>Seu carrinho está vazio.</h3>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "1fr 400px",
                gap: "40px",
                alignItems: "start",
              }}
            >

              {/* FORMULÁRIO */}

              <form
                className="checkout-form"
                onSubmit={handleSubmit}
              >
                <input
                  type="text"
                  placeholder="Nome completo"
                  value={nome}
                  onChange={(e) =>
                    setNome(e.target.value)
                  }
                />

                <input
                  type="text"
                  placeholder="WhatsApp"
                  value={whatsapp}
                  onChange={(e) =>
                    setWhatsapp(
                      e.target.value
                    )
                  }
                />

                <textarea
                  rows="5"
                  placeholder="Observações (opcional)"
                  value={observacao}
                  onChange={(e) =>
                    setObservacao(
                      e.target.value
                    )
                  }
                />

                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Enviar Pedido
                </button>
              </form>

              {/* RESUMO */}

              <div
                className="card"
                style={{
                  padding: "25px",
                }}
              >
                <h2
                  style={{
                    marginBottom: "20px",
                  }}
                >
                  Resumo do Pedido
                </h2>

                {cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      marginBottom: "15px",
                    }}
                  >
                    <div>
                      {item.name}
                      <br />
                      <small>
                        Qtd:{" "}
                        {item.quantity}
                      </small>
                    </div>

                    <strong>
                      R${" "}
                      {(
                        item.price *
                        item.quantity
                      ).toFixed(2)}
                    </strong>
                  </div>
                ))}

                <hr
                  style={{
                    margin: "20px 0",
                  }}
                />

                <h3>
                  Total: R${" "}
                  {totalPrice.toFixed(2)}
                </h3>
              </div>

            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}