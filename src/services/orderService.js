export function createOrder(data) {
  const orderNumber =
    "RDAV-" +
    Date.now().toString().slice(-6);

  return {
    id: orderNumber,
    ...data,
  };
}