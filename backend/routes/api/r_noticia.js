import { Router } from "express";
import { createNoticia, deleteNoticia, updateNoticia, getAllNoticias, getNoticiaById } from "../../controllers/c_noticia.js";
import { upload } from "../../middlewares/upload.js";
import { protect } from "../../middlewares/auth.js";
import { checkRole } from "../../middlewares/role.js";

const router = Router();

router.get("/", getAllNoticias);
router.get("/:id", getNoticiaById);

router.post("/", protect, checkRole(['super_admin', 'admin']), upload.single("imgNoticia"), createNoticia);
router.put("/:id", protect, checkRole(['super_admin', 'admin']), upload.single("imgNoticia"), updateNoticia);
router.delete("/:id", protect, checkRole(['super_admin']), deleteNoticia);

export default router;