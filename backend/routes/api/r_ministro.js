import { Router } from "express";
import { createMinistro, deleteMinistro, updateMinistro, getAllMinistros, getMinistroById } from "../../controllers/c_ministro.js";
import upload from "../../middlewares/upload.js";

const router = Router();


router.post("/",upload.single("fotoUrl"), createMinistro);
router.get("/", getAllMinistros);
router.get("/:id", getMinistroById);
router.put("/:id", upload.single("fotoUrl"), updateMinistro);
router.delete("/:id", deleteMinistro);

export default router;
