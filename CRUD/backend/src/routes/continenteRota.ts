import { Router } from "express";
import { getContinentes, postContinentes, deletarContinentes, updateContinentes } from "../controllers/continenteController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();
router.use(authMiddleware);

router.get("/", getContinentes);
router.post("/", postContinentes);
router.delete("/:id", deletarContinentes);
router.put("/:id", updateContinentes);

export default router;