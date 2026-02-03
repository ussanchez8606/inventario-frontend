import api from "../api/api";

export const getDepositos = async () => {
  const response = await api.get("/depositos");
  return response.data;
};

export const createDeposito = async (deposito) => {
  const response = await api.post("/depositos", deposito);
  return response.data;
};

export const updateDeposito = async (id, deposito) => {
  const response = await api.put(`/depositos/${id}`, deposito);
  return response.data;
};

export const deleteDeposito = async (id) => {
  const response = await api.delete(`/depositos/${id}`);
  return response.data;
};
