import { Router } from "express";
import { createSede, deleteSede, updateSede, getAllSedes, getSedeById, getSedeConMinistro } from "../../controllers/c_sede.js";
import { protect } from "../../middlewares/auth.js";
import { checkRole } from "../../middlewares/role.js";

const router = Router();

router.get("/", getAllSedes);
router.get("/:id", getSedeById);
router.get("/:id/ministro", getSedeConMinistro);

router.post("/", protect, checkRole(['super_admin']), createSede); 
router.put("/:id", protect, checkRole(['super_admin', 'admin']), updateSede);
router.delete("/:id", protect, checkRole(['super_admin']), deleteSede);

export default router;