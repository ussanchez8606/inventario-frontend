import axios from "axios";

// Crear instancia de axios
const api = axios.create({
  baseURL: "http://localhost:3001/api", // <-- Aquí pones tu URL de backend real
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptores para agregar Token (si es que usas login JWT)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
