import { Router } from "express";
import { createTestimonio, deleteTestimonio, updateTestimonio, getAllTestimonios, getTestimonioById } from "../../controllers/c_testimonio.js";
import { upload } from "../../middlewares/upload.js";
import { protect } from "../../middlewares/auth.js";
import { checkRole } from "../../middlewares/role.js";

const router = Router();

router.get("/", getAllTestimonios);
router.get("/:id", getTestimonioById);

router.post("/", protect, checkRole(['super_admin', 'admin']), upload.single("imgTestimonio"), createTestimonio);
router.put("/:id", protect, checkRole(['super_admin', 'admin']), upload.single("imgTestimonio"), updateTestimonio);
router.delete("/:id", protect, checkRole(['super_admin']), deleteTestimonio);

export default router;