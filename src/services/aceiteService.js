// src/services/aceiteService.js
import api from "../api/api";

export const getAceites = async () => {
  const response = await api.get("/aceites");
  return response.data;
};

export const createAceite = async (aceiteData) => {
  const response = await api.post("/aceites", aceiteData);
  return response.data;
};

export const updateAceite = async (id, aceiteData) => {
  const response = await api.put(`/aceites/${id}`, aceiteData);
  return response.data;
};

export const deleteAceite = async (id) => {
  const response = await api.delete(`/aceites/${id}`);
  return response.data;
};
