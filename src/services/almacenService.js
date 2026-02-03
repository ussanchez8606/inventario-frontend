import api from "../api/api"; // Instancia Axios

// Obtener todos los almacenes
export const getAlmacenes = async () => {
  const response = await api.get("/almacenes");
  return response.data;
};

// Crear nuevo almacén
export const createAlmacen = async (data) => {
  const response = await api.post("/almacenes", data);
  return response.data;
};

// Actualizar un almacén (lo vamos a usar luego)
export const updateAlmacen = async (id, data) => {
  const response = await api.put(`/almacenes/${id}`, data);
  return response.data;
};

// Eliminar un almacén (lo vamos a usar luego)
export const deleteAlmacen = async (id) => {
  const response = await api.delete(`/almacenes/${id}`);
  return response.data;
};
