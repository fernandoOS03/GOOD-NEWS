
import m_ministro from '../models/m_ministro.js'
import m_cargo from '../models/m_cargo.js'

export const getMinistros = async (page = 1, limit = 10) => {
    try {
        const offset = async(page - 1) * limit;
        const { count, rows } = await m_ministro.findAndCountAll({
            include: ['cargo', 'sede'],
            limit: limit,
            offset: offset,
            order: [['createdAt', 'DESC']]
        });
        return {
            totalItems: count,
            totalPages: Math.ceil(count / limit),
            currentPages: page,
            ministros: rows
        }
        return ministros;
    } catch (error) {
        console.error(" [Servicio] Error al obtener los ministros de la DB: ", error);
        throw error;
    }
};

export const getMinistroById = async (id) => {
    try {
        const ministro = await m_ministro.findByPk(id, {
            include: ['cargo', 'sede']
        });
        return ministro;
    } catch (error) {
        console.error(" [Servicio] Error al obtener ministro de la DB: ", error);
        throw error;
    }
};

export const createMinistro = async (datosMinistro) => {
    try {
        const resultado = await m_ministro.create(datosMinistro);
        return resultado.id;
    } catch (error) {
        console.error(" [Servicio] Error al crear ministro en la DB: ", error);
        throw error;
    }
};

export const updateMinistro = async (id, datosMinistro) => {
    try {
        const resultado = await m_ministro.update(datosMinistro, {
            where: { id: id }
        })
        return resultado[0];
    } catch (error) {
        console.error(" [Servicio] Error al editar ministro en la DB: ", error);
        throw error;
    }
};

export const deleteMinistro = async (id) => {
    try {
        const resultado = await m_ministro.destroy({
            where: { id: id }
        });
        return resultado;

    } catch (error) {
        console.error(" [Servicio] Error al eliminar ministro en la DB: ", error);
        throw error;
    }
};

