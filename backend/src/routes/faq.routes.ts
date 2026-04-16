import { Router } from "express";
import {
  getFaqs,
  getFaqById,
  createFaq,
  updateFaq,
  deleteFaq,
} from "../controllers/faq.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

// Public routes (no auth)
router.get("/", getFaqs);
router.get("/:id", getFaqById);

// Protected routes (auth required)
router.post("/", authMiddleware, createFaq);
router.put("/:id", authMiddleware, updateFaq);
router.delete("/:id", authMiddleware, deleteFaq);

export default router;
