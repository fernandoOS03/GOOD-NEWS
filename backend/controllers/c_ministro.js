import * as ministroService from "../services/s_ministro.js";
import {ministroSchema} from "../validators/v_ministro.js";
import {ministroResponseDto, ministroListDto} from "../dtos/ministroDto.js";
import { success } from "zod";

export const getAllMinistros = async (req, res) => {
 
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const data = await ministroService.getMinistros(page, limit);
    const ministrosLimpios = ministroListDto(data);

    res.status(200).json({ 
      success: true, 
      data :ministrosLimpios,
      pagination : {
        total : data.totalItems,
        pages : data.totalPages,
        current : data.currentPage,
      }
    });
  } catch (error) {
    console.error("Error al obtener los ministros : ", error);
    res.status(500).json({ success: false, message: "Error Interno" });
  }
};

export const getMinistroById = async (req, res) => {
  const { id } = req.params;

  try {
    const data = await ministroService.getMinistroById(id);
    if (!data) return res.status(404).json({success: false, message:"No encontrado"})
    
    const ministroLimpio = ministroResponseDto(data);

    res.status(200).json({ success: true, data:ministroLimpio });
    
  } catch (error) {
    console.error("Error al obtener el ministro : ", error);
    res.status(500).json({ success: false, message: "Error Interno" });
  }
};

export const createMinistro = async (req, res) => {
  try {

    let fotoUrl = "";

    if(req.file){
      const b64 = Buffer.from(req.file.buffer).toString("base64");
      let dataURI = "data:" + req.file.mimetype + ";base64," + b64;

      const cldRes = await cloudinary.uploader.upload(dataURI,{
        folder : "ministros",
        resource_type : "auto"
      });   
      //Esta url es la que se guardara en la base de datos
      fotoUrl = cldRes.secure_url; 
    }
    const nuevoMinistro = {
      ...req.body,
      fotoUrl : fotoUrl
    }

    const data = await ministroService.createMinistro(nuevoMinistro);
    res.status(201).json({ success: true, message: "Ministro creado Exitosamente.", id:data});
  } catch (error) {
    console.error("Error al crear el ministro : ", error);
    res.status(500).json({ success: false, message: "Error..." });
  }
};

export const updateMinistro = async (req, res) => {
  const { id } = req.params;

  try {
    const data = await ministroService.updateMinistro(id, req.body);
    if (data === 0) {
      return res.status(404).json({ success: false, message: "Ministro no encontrado" });
    }
    res.status(200).json({ success: true, message: "Ministro actualizado correctamente." });
  } catch (error) {
    console.error("Error al editar el ministro : ", error);
    res.status(500).json({ success: false, message: "Error..." });
  }
};

export const deleteMinistro = async (req, res) => {
  const { id } = req.params;

  try {
    const data = await ministroService.deleteMinistro(id);
    if (data === 0) {
      return res.status(404).json({ success: false, message: "Ministro no encontrado." });
    }
    res.status(200).json({ success: true, message: "Ministro eliminado correctamente." });
  } catch (error) {
    console.error("Error al eliminar el ministro : ", error);
    res.status(500).json({ success: false, message: "Error..." });
  }
};
