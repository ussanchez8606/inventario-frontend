// src/services/productoService.js
import api from "../api/api";

export const getProductos = async () =>{
  const response = await api.get("/productos");
  return response.data;
}

export const createProducto = async (idCategoria) => {
  const response = await api.post("/productos", { id_categoria: idCategoria });
  return response.data; // { id: 123 }
};

