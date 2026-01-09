import { Router } from "express";
import { createNoticia, deleteNoticia, updateNoticia, getAllNoticias, getNoticiaById } from "../../controllers/c_noticia.js";
import upload from "../../middlewares/upload.js";
const router = Router();

router.post("/", upload.single("imgNoticia"), createNoticia);
router.get("/", getAllNoticias);
router.get("/:id", getNoticiaById);
router.put("/:id", upload.single("imgNoticia"), updateNoticia);
router.delete("/:id", deleteNoticia);

export default router;
