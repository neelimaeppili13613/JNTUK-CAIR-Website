import { Router } from "express";
import {
  getAllSections,
  getSectionByKey,
  getSectionsByGroup,
  updateSection,
  createSection,
} from "../controllers/pageSection.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

// Public routes
router.get("/", getAllSections);
router.get("/key/:key", getSectionByKey);
router.get("/group/:group", getSectionsByGroup);

// Protected routes
router.put("/:id", authMiddleware, updateSection);
router.post("/", authMiddleware, createSection);

export default router;
