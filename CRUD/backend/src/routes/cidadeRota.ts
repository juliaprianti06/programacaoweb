import { Router } from "express";
import { deleteCidades, getCidades, postCidades, updateCidades } from "../controllers/cidadeController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();
router.use(authMiddleware);

router.get("/", getCidades);
router.post("/", postCidades);
router.delete("/:id", deleteCidades);
router.put("/:id", updateCidades);

export default router;