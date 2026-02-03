import api from "../api/api";

export const getVehiculos = async () => {
  const response = await api.get("/vehiculos");
  return response.data;
};

export const createVehiculo = async (vehiculoData) => {
  const response = await api.post("/vehiculos", vehiculoData);
  return response.data;
};

export const updateVehiculo = async (id, vehiculoData) => {
  const response = await api.put(`/vehiculos/${id}`, vehiculoData);
  return response.data;
};

export const deleteVehiculo= async (id) => {
  const response = await api.delete(`/vehiculos/${id}`);
  return response.data;
};
