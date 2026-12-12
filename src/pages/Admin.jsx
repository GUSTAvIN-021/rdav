import { useCallback, useEffect, useMemo, useState } from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";

import { supabase } from "../lib/supabase";
import { ORDER_STATUS, fetchOrders, updateOrderStatus } from "../services/orderService";
import { formatPrice } from "../config";

import "../styles/admin.css";

export default function Admin() {
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(!!supabase);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecking(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) =>
      setSession(newSession)
    );
    return () => data.subscription.unsubscribe();
  }, []);

  let content;
  if (!supabase) {
    content = <p className="empty-state">O Supabase não está configurado neste site.</p>;
  } else if (checking) {
    content = <p className="empty-state">Carregando...</p>;
  } else if (!session) {
    content = <LoginForm />;
  } else {
    content = <OrdersPanel email={session.user.email} />;
  }

  return (
    <>
      <Header />
      <section className="section">
        <div className="container">{content}</div>
      </section>
      <Footer />
    </>
  );
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError("E-mail ou senha incorretos.");
    setLoading(false);
  }

  return (
    <form className="checkout-form admin-login" onSubmit={handleSubmit}>
      <h1 className="section-title">Área da liderança</h1>
      <label>
        E-mail
        <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label>
        Senha
        <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </label>
      {error && <p className="form-error">{error}</p>}
      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}

function OrdersPanel({ email }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ativos");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("pedidos");

  const applyResult = useCallback((promise) => {
    promise
      .then((data) => {
        setOrders(data);
        setError("");
      })
      .catch((err) => setError("Não foi possível carregar os pedidos: " + err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    applyResult(fetchOrders());
  }, [applyResult]);

  function load() {
    setLoading(true);
    applyResult(fetchOrders());
  }

  async function changeStatus(order, status) {
    const previous = order.status;
    setOrders((list) => list.map((o) => (o.id === order.id ? { ...o, status } : o)));
    try {
      await updateOrderStatus(order.id, status);
    } catch (err) {
      setOrders((list) => list.map((o) => (o.id === order.id ? { ...o, status: previous } : o)));
      alert("Não foi possível atualizar: " + err.message);
    }
  }

  const valid = orders.filter((o) => o.status !== "cancelado");
  const stats = {
    pedidos: valid.length,
    total: valid.reduce((acc, o) => acc + Number(o.total), 0),
    recebido: valid
      .filter((o) => o.status !== "novo")
      .reduce((acc, o) => acc + Number(o.total), 0),
    pendentes: orders.filter((o) => o.status === "novo").length,
  };

  const term = search.trim().toLowerCase();
  const visible = orders.filter((o) => {
    if (filter === "ativos" && (o.status === "entregue" || o.status === "cancelado")) return false;
    if (filter !== "ativos" && filter !== "todos" && o.status !== filter) return false;
    if (!term) return true;
    return (
      o.nome.toLowerCase().includes(term) ||
      o.order_number.toLowerCase().includes(term) ||
      o.whatsapp.replace(/\D/g, "").includes(term.replace(/\D/g, "") || "§")
    );
  });

  return (
    <div className="admin">
      <div className="admin-top">
        <h1 className="section-title">Pedidos</h1>
        <div className="admin-user">
          <small>{email}</small>
          <button className="btn btn-secondary" onClick={load}>Atualizar</button>
          <button className="btn btn-secondary" onClick={() => supabase.auth.signOut()}>Sair</button>
        </div>
      </div>

      <div className="admin-stats">
        <div className="card"><span>Pedidos</span><strong>{stats.pedidos}</strong></div>
        <div className="card"><span>Aguardando pagamento</span><strong>{stats.pendentes}</strong></div>
        <div className="card"><span>Total vendido</span><strong>{formatPrice(stats.total)}</strong></div>
        <div className="card"><span>Recebido</span><strong>{formatPrice(stats.recebido)}</strong></div>
      </div>

      <div className="admin-tabs">
        <button className={tab === "pedidos" ? "variant-btn active" : "variant-btn"} onClick={() => setTab("pedidos")}>
          Lista de pedidos
        </button>
        <button className={tab === "producao" ? "variant-btn active" : "variant-btn"} onClick={() => setTab("producao")}>
          Resumo para produção
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}
      {loading && <p className="empty-state">Carregando...</p>}

      {!loading && tab === "producao" && <ProductionSummary orders={valid} />}

      {!loading && tab === "pedidos" && (
        <>
          <div className="admin-filters">
            <input
              className="search-input"
              placeholder="Buscar por nome, número ou WhatsApp"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="ativos">Em andamento</option>
              <option value="todos">Todos</option>
              {Object.entries(ORDER_STATUS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          {visible.length === 0 && <p className="empty-state">Nenhum pedido encontrado.</p>}

          <div className="admin-orders">
            {visible.map((order) => (
              <OrderCard key={order.id} order={order} onStatus={changeStatus} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function OrderCard({ order, onStatus }) {
  const phone = order.whatsapp.replace(/\D/g, "");
  return (
    <div className={`card admin-order status-${order.status}`}>
      <div className="admin-order-head">
        <div>
          <strong>{order.order_number}</strong>
          <small>{new Date(order.created_at).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}</small>
        </div>
        <select value={order.status} onChange={(e) => onStatus(order, e.target.value)}>
          {Object.entries(ORDER_STATUS).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      <p>
        <strong>{order.nome}</strong> ·{" "}
        <a href={`https://wa.me/55${phone}`} target="_blank" rel="noreferrer">{order.whatsapp}</a>
      </p>

      <ul>
        {order.items.map((item, i) => (
          <li key={i}>
            {item.quantity}x {item.name}
            {(item.model || item.size) && ` (${[item.model, item.size && `Tam. ${item.size}`].filter(Boolean).join(" • ")})`}
          </li>
        ))}
      </ul>

      {order.observacao && <p className="admin-obs">“{order.observacao}”</p>}

      <strong>{formatPrice(order.total)}</strong>
    </div>
  );
}

// Soma quantas peças de cada produto/modelo/tamanho foram pedidas
function ProductionSummary({ orders }) {
  const rows = useMemo(() => {
    const map = new Map();
    for (const order of orders) {
      for (const item of order.items) {
        const key = [item.name, item.model, item.size].join("|");
        const row = map.get(key) || { name: item.name, model: item.model, size: item.size, quantity: 0 };
        row.quantity += item.quantity;
        map.set(key, row);
      }
    }
    return [...map.values()].sort((a, b) =>
      [a.name, a.model, a.size].join().localeCompare([b.name, b.model, b.size].join())
    );
  }, [orders]);

  if (rows.length === 0) return <p className="empty-state">Nenhum pedido ainda.</p>;

  return (
    <div className="card admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr><th>Produto</th><th>Modelo</th><th>Tamanho</th><th>Qtd</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={[r.name, r.model, r.size].join("|")}>
              <td>{r.name}</td><td>{r.model || "—"}</td><td>{r.size || "—"}</td><td><strong>{r.quantity}</strong></td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr><td colSpan="3">Total de peças (sem cancelados)</td><td><strong>{rows.reduce((a, r) => a + r.quantity, 0)}</strong></td></tr>
        </tfoot>
      </table>
    </div>
  );
}
