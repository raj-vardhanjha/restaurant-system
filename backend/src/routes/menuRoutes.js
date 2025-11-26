import { Router } from "express";
import { getMenu, createMenuItem } from "../controllers/menuController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getMenu);
router.post("/", protect(["manager"]), createMenuItem);

export default router;
