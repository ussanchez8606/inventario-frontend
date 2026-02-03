import api from "../api/api";

export const getLlantas = async () =>{
    const response = await api.get("/llantas");
    return response.data;
};

export const createLlanta = async (llantaData) =>{
    const response = await api.post('/llantas', llantaData);
    return response.data;
}
export const updateLlanta = async (id, llantaData) => {
  const response = await api.put(`/llantas/${id}`, llantaData);
  return response.data;
};

export const deleteLlanta = async (id) => {
  const response = await api.delete(`/llantas/${id}`);
  return response.data;
};