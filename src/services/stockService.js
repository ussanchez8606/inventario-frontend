import api from "../api/api";

export const getStocks = async () => {
    const response = await api.get("/stocks");
    return response.data;
};

export const createStock = async (stock) => {
    const response = await api.post("/stocks", stock);
    return response.data;
};

export const updateStock = async (id, stock) =>{
    const response = await api.put(`/stocks/${id}`, stock);
    return response.data;
};

export const deleteStock = async (id) =>{
    const response = await api.delete(`/stocks/${id}`);
    return response.data;
}