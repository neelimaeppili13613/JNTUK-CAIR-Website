import { Router } from "express";
import {
  getMous,
  getMouById,
  createMou,
  updateMou,
  deleteMou,
} from "../controllers/mou.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

// Public routes
router.get("/", getMous);
router.get("/:id", getMouById);

// Protected routes
router.post("/", authMiddleware, createMou);
router.put("/:id", authMiddleware, updateMou);
router.delete("/:id", authMiddleware, deleteMou);

export default router;
