import { Router } from "express";
import {
  getImages,
  getImageById,
  createImage,
  updateImage,
  deleteImage,
  editorImageUpload, // ✅ add this
} from "../controllers/image.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { upload } from "../config/multer";

const router = Router();

/* =========================
   ⭐ Editor.js Upload Route
   MUST BE FIRST
========================= */
router.post(
  "/editor-upload",
  authMiddleware,
  upload.single("image"),
  editorImageUpload
);

/* =========================
   Public routes
========================= */
router.get("/", getImages);
router.get("/:id", getImageById);

/* =========================
   Protected routes
========================= */
router.post("/", authMiddleware, upload.single("image"), createImage);
router.put("/:id", authMiddleware, updateImage);
router.delete("/:id", authMiddleware, deleteImage);

export default router;