import { STORE, formatPrice } from "../config";
import { variantLabel } from "../contexts/CartContext";

const LAST_ORDER_KEY = "rdav-last-order";

export function createOrder(data) {
  const order = {
    orderNumber: "RDAV-" + Date.now().toString(36).toUpperCase().slice(-6),
    createdAt: new Date().toISOString(),
    ...data,
  };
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
