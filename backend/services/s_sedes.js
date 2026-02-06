import m_sedes from "../models/m_sede.js";

export const getSedes = async () => {
    try {
        const sedeNacional = await m_sedes.findAll({
            include: ['ministro']
        });
        return sedeNacional;
    } catch (error) {
        console.error(" [Servicio] Error al obtener las sedes Nacionales de la DB: ", error);
        throw error;
    }
};

export const createSede = async (datosSede) => {
    try {
        const resultado = await m_sedes.create(datosSede);
        return resultado.id;
    } catch (error) {
        console.error(" [Servicio] Error al crear sede en la DB: ", error);
        throw error;
    }
};

export const updateSede = async (id, datosSede) => {
    try {
        const resultado = await m_sedes.update(datosSede, {
            where: { id: id }
        });
        return resultado[0];
    } catch (error) {
        console.error(" [Servicio] Error al editar sede en la DB: ", error);
        throw error;
    }
};

export const deleteSede = async (id) => {
    try {
        const resultado = await m_sedes.destroy({ where: { id: id } });
        return resultado;
    } catch (error) {
        console.error(" [Servicio] Error al eliminar sede en la DB: ", error);
        throw error;
    }
};

export const getSedeById = async (id) => {
    try {
        const sedeNacional = await m_sedes.findByPk(id, {
            include: ['ministro']
        });
        return sedeNacional;
    } catch (error) {
        console.error(" [Servicio] Error al obtener sede de la DB: ", error);
        throw error;
    }
};

export const getSedeConMinistro = async (idSede) => {
    try {
        const sedeConMinistro = await m_sedes.findByPk(idSede, {
            include: ['ministro']
        });
        return sedeConMinistro;
    } catch (error) {
        console.error("[Servicio] Error al obtener sede con ministro de la DB: ", error);
        throw error;
    }
};