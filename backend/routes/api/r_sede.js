import { Router } from "express";
import { createSede, deleteSede, updateSede, getAllSedes, getSedeById, getSedeConMinistro } from "../../controllers/c_sede.js";

const router = Router();

router.post("/", createSede);
router.get("/", getAllSedes);
router.get("/:id", getSedeById);
router.get("/:id/ministro", getSedeConMinistro);
router.put("/:id", updateSede);
router.delete("/:id", deleteSede);

export default router;
