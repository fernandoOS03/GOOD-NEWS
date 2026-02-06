import { Router } from "express";
import { getAllHorasPiadosas, getHoraPiadosaById, updateHoraPiadosa, createHoraPiadosa, deleteHoraPiadosa, getHraPiadConMinistro } from "../../controllers/c_horaPiadosa.js";
import { protect } from "../../middlewares/auth.js";
import { checkRole } from "../../middlewares/role.js";

const router = Router();

router.get("/", getAllHorasPiadosas);
router.get("/:id", getHoraPiadosaById);
router.get("/:id/ministro", getHraPiadConMinistro);

router.post("/", protect, checkRole(['super_admin', 'admin']), createHoraPiadosa);
router.put("/:id", protect, checkRole(['super_admin', 'admin']), updateHoraPiadosa);
router.delete("/:id", protect, checkRole(['super_admin']), deleteHoraPiadosa);

export default router;