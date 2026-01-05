import * as sedesService from "../services/s_sedes.js";

export const getAllSedes = async (req, res) => {
  try {
    const data = await sedeNacionalService.getSedes();
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Error al obtener las sedes Nacionales : ", error);
    res.status(500).json({ success: false, message: "Error..." });
  }
};

export const getSedeById = async (req, res) => {
  const { id } = req.params;

  try {
    const data = await sedeNacionalService.getSedeById(id);
    if (!data) {
      return res.status(404).json({ success: false, message: "Sede Nacional no encontrada" });
    }
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Error al obtener la sede Nacional : ", error);
    res.status(500).json({ success: false, message: "Error..." });
  }
};

export const createSede= async (req, res) => {
  try {
    const data = await sedeNacionalService.createSede(req.body);
    res.status(201).json({ success: true, message: "Sede Nacional creada Exitosamente.", id: data });
  } catch (error) {
    console.error("Error al crear la sede Nacional : ", error);
    res.status(500).json({ success: false, message: "Error..." });
  }
};

export const updateSede = async (req, res) => {
  const { id } = req.params;

  try {
    const data = await sedeNacionalService.updateSede(id, req.body);
    if (data === 0) {
      return res.status(404).json({ success: false, message: "Sede Nacional no encontrada" });
    }
    res.status(200).json({ success: true, message: "Sede Nacional actualizada correctamente." });
  } catch (error) {
    console.error("Error al editar la sede nacional : ", error);
    res.status(500).json({ success: false, message: "Error..." });
  }
};

export const deleteSede = async (req, res) => {
  const { id } = req.params;

  try {
    const data = await sedesService.deleteSede(id);
    if (data === 0) {
      return res.status(404).json({ success: false, message: "Sede Nacional no encontrada" });
    }
    res.status(200).json({ success: true, message: "Sede Nacional eliminada correctamente." });
  } catch (error) {
    console.error("Error al eliminar la sede nacional : ", error);
    res.status(500).json({ success: false, message: "Error..." });
  }
};

export const getSedeConMinistro = async (req, res) => {
  const { id } = req.params;
  try {
    const data = await sedeNacionalService.getSedeConMinistro(id);
    if (!data) {
      return res.status(404).json({ success: false, message: "Sede o recurso asociado no encontrado." });
    }
    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Error al obtener la sede nacional con ministro : ", error.message);
    res.status(500).json({ success: false, message: "Error..." });
  }
};
