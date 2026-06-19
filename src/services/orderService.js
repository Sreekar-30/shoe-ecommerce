import api from "./api";

export const createCheckoutSession = async (payload) => {
  const { data } = await api.post("/orders/checkout-session", payload);
  return data;
};

export const verifyOrder = async (sessionId) => {
  const { data } = await api.get("/orders/verify", { params: { sessionId } });
  return data;
};

export const fetchMyOrders = async () => {
  const { data } = await api.get("/orders/mine");
  return data;
};
