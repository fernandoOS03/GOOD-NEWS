import { Router } from "express";
import { createMinistro, deleteMinistro, updateMinistro, getAllMinistros, getMinistroById } from "../../controllers/c_ministro.js";
import { upload } from "../../middlewares/upload.js";
import { protect } from "../../middlewares/auth.js";
import { checkRole } from "../../middlewares/role.js";

const router = Router();

router.get("/", getAllMinistros);
router.get("/:id", getMinistroById);

router.post("/", protect, checkRole(['super_admin', 'admin']), upload.single("fotoUrl"), createMinistro);
router.put("/:id", protect, checkRole(['super_admin', 'admin']), upload.single("fotoUrl"), updateMinistro);
router.delete("/:id", protect, checkRole(['super_admin']), deleteMinistro);

export default router;