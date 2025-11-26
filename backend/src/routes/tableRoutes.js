import { Router } from "express";
import { getTables, createTable } from "../controllers/tableController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getTables);
router.post("/", protect(["manager"]), createTable);

export default router;
