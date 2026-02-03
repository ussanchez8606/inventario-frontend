import api from "../api/api";

export const getNeumaticos = async () =>{
    const response = await api.get('/neumaticos');
    return response.data;
}

export const createNeumatico = async (neumaticoData) => {
    const response = await api.post('/neumaticos', neumaticoData);
    return response.data;
}

export const updateNeumatico= async (id, neumaticoData) => {
  const response = await api.put(`/neumaticos/${id}`, neumaticoData);
  return response.data;
};

export const deleteNeumatico= async (id) => {
  const response = await api.delete(`/neumaticos/${id}`);
  return response.data;
};