// src/services/categoriaService.js
import api from "../api/api";

export const getCategorias = async () => {
  const response = await api.get("/categorias");
  return response.data;
};

export const createCategoria = async (categoria) => {
  const response = await api.post("/categorias", categoria);
  return response.data;
};

export const updateCategoria = async (id, categoria) => {
  const response = await api.put(`/categorias/${id}`, categoria);
  return response.data;
};

export const deleteCategoria = async (id) => {
  const response = await api.delete(`/categorias/${id}`);
  return response.data;
};
