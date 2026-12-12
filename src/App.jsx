import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Loja from "./pages/Loja";
import Produto from "./pages/Produto";
import Carrinho from "./pages/Carrinho";
import Checkout from "./pages/Checkout";
import PedidoSucesso from "./pages/PedidoSucesso";
import Admin from "./pages/Admin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/loja" element={<Loja />} />
      <Route path="/produto/:id" element={<Produto />} />
      <Route path="/carrinho" element={<Carrinho />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/pedido-sucesso" element={<PedidoSucesso />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}

export default App;