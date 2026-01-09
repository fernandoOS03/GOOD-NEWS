import { Router } from "express";
import { createTestimonio, deleteTestimonio, updateTestimonio, getAllTestimonios, getTestimonioById } from "../../controllers/c_testimonio.js";
import upload from "../../middlewares/upload.js";
const router = Router();

router.post("/", upload.single("imgTestimonio"), createTestimonio);
router.get("/", getAllTestimonios);
router.get("/:id", getTestimonioById);
router.put("/:id",upload.single("imgTestimonio"), updateTestimonio);
router.delete("/:id", deleteTestimonio);
export default router;
