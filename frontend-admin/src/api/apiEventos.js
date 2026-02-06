import axiosInstance from "./axiosInstance";

const API_ENDPOINT = '/eventos';

export const getAllEvents = async () => {
    const res = await axiosInstance.get(API_ENDPOINT);
    return res.data;
};

export const getEventById = async (id) => {
    const res = await axiosInstance.get(`${API_ENDPOINT}/${id}`);
    return res.data;
};

export const createEvento = async (eventoData) => {
    try {       
            const formData = new FormData();
        
            for( const key in eventoData){
                if (eventoData[key] !==  null && eventoData[ key] !== undefined){
                    formData.append(key, eventoData[key])
                }
            }     
            const res = await axiosInstance.post(API_ENDPOINT, formData);
            return res.data;
    } catch (error) {
        console.error("Error al crear el evento", error);
        throw error;
        
    }

};

export const updateEvento = async (id, eventoData) => {
    const formData = new FormData();
    
    for (const key in eventoData) {
        if (eventoData[key] !== null && eventoData[key] !== undefined) {
             formData.append(key, eventoData[key]);
        }
    }

    const res = await axiosInstance.put(`${API_ENDPOINT}/${id}`, formData);
    return res.data;
};

export const deleteEvento = async (id) => {
    const res = await axiosInstance.delete(`${API_ENDPOINT}/${id}`);
    return res.data;
};