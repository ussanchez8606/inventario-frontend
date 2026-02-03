import api from "../api/api";

export const getBaterias = async () =>{
    const response = await api.get("/baterias");
    return response.data;
};

export const createBateria = async (bateriaData) =>{
    const response = await api.post('/baterias', bateriaData);
    return response.data;
}
export const updateBateria = async (id, bateriaData) => {
  const response = await api.put(`/baterias/${id}`, bateriaData);
  return response.data;
};

export const deleteBateria = async (id) => {
  const response = await api.delete(`/baterias/${id}`);
  return response.data;
};