// Configurações gerais da loja — altere aqui sem mexer no resto do código.
export const STORE = {
  name: "RDAV",
  // Número que recebe os pedidos (formato internacional, só dígitos)
  whatsappNumber: "5521967609271",
};

export function formatPrice(value) {
  return Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
