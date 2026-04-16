import { Router } from "express";
import {
  getFees,
  getFeeById,
  createFee,
  updateFee,
  deleteFee,
  getPublicFees,
} from "../controllers/fee.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

//
// ======================
// PUBLIC ROUTE
// ======================
//

// GET /api/fees/public
router.get("/public", getPublicFees);

//
// ======================
// ADMIN ROUTES (Protected)
// ======================
//

// GET /api/fees
router.get("/", authMiddleware, getFees);

// GET /api/fees/:id
router.get("/:id", authMiddleware, getFeeById);

// POST /api/fees
router.post("/", authMiddleware, createFee);

// PUT /api/fees/:id
router.put("/:id", authMiddleware, updateFee);

// DELETE /api/fees/:id
router.delete("/:id", authMiddleware, deleteFee);

export default router;