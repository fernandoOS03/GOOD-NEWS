import { Router } from "express";
import { createEvento, updateEvento, deleteEvento, getAllEventos, getEventoById } from "../../controllers/c_evento.js";
import { upload } from "../../middlewares/upload.js";
import { protect } from "../../middlewares/auth.js";
import { checkRole } from "../../middlewares/role.js";
const router = Router();
    
router.get("/", getAllEventos);
router.get("/:id", getEventoById);

router.delete("/:id",protect, checkRole(['super_admin']), deleteEvento);
router.post("/",protect, checkRole(['super_admin']), upload.single("imgEvento"), createEvento);
router.put("/:id",protect, checkRole(['super_admin','admin']), upload.single("imgEvento"), updateEvento);

export default router;