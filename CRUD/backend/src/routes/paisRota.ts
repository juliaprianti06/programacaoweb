import { Router } from "express";
import { deletePaises, getPaises, postPaises, updatePaises } from "../controllers/paisController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();
router.use(authMiddleware);

router.get("/", getPaises);
router.post("/", postPaises);
router.delete("/:id", deletePaises)
router.put("/:id", updatePaises)
export default router;