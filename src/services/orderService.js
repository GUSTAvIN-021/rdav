import { STORE, formatPrice } from "../config";
import { variantLabel } from "../contexts/CartContext";
import { supabase } from "../lib/supabase";

const LAST_ORDER_KEY = "rdav-last-order";

export const ORDER_STATUS = {
  novo: "Novo",
  pago: "Pago",
  entregue: "Entregue",
  cancelado: "Cancelado",
};

// Salva o pedido no navegador e no Supabase.
// Se o Supabase falhar, o pedido segue pelo WhatsApp mesmo assim.
export async function createOrder(data) {
  const order = {
    orderNumber: "RDAV-" + Date.now().toString(36).toUpperCase().slice(-6),
    createdAt: new Date().toISOString(),
    ...data,
  };

  if (supabase) {
    const { error } = await supabase.from("orders").insert({
      order_number: order.orderNumber,
      nome: order.nome,
      whatsapp: order.whatsapp,
      observacao: order.observacao || null,
      total: order.totalPrice,
      items: order.cart.map((item) => ({
        product_id: item.id,
        name: item.name,
        model: item.selectedModel || null,
        size: item.selectedSize || null,
        price: item.price,
        quantity: item.quantity,
      })),
    });
    order.saved = !error;
    if (error) console.error("Erro ao salvar pedido:", error.message);
  }

  localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
  return order;
}

export function getLastOrder() {
  try {
    return JSON.parse(localStorage.getItem(LAST_ORDER_KEY));
  } catch {
    return null;
  }
}

export async function fetchOrders() {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function updateOrderStatus(id, status) {
  const { error } = await supabase.from("orders").update({ status }).eq("id", id);
  if (error) throw error;
}

export function buildWhatsappUrl(order) {
  const lines = order.cart.map((item) => {
    const variant = variantLabel(item);
    return `• ${item.quantity}x ${item.name}${variant ? ` (${variant})` : ""} — ${formatPrice(item.price * item.quantity)}`;
  });

  const message = [
    `Olá! Gostaria de confirmar meu pedido na ${STORE.name}.`,
    "",
    `*Pedido:* ${order.orderNumber}`,
    "",
    ...lines,
    "",
    `*Total:* ${formatPrice(order.totalPrice)}`,
    "",
    `*Nome:* ${order.nome}`,
    `*WhatsApp:* ${order.whatsapp}`,
    order.observacao ? `*Observações:* ${order.observacao}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
