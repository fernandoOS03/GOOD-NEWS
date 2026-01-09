import { Router } from "express";
import { createEvento, updateEvento, deleteEvento, getAllEventos, getEventoById } from "../../controllers/c_evento.js";
import upload from "../../middlewares/upload.js";
const router = Router();
    
router.post("/", upload.single("imgEvento"), createEvento);
router.get("/", getAllEventos);
router.get("/:id", getEventoById);
router.put("/:id", upload.single("imgEvento"), updateEvento);
router.delete("/:id", deleteEvento);

export default router;