import express from "express";
import { createRecharge, getUserRecharges, getAllPlans, createPlan, updatePlan, deletePlan, getAllUsers, getAllRecharges } from "../controllers/rechargeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", protect, createRecharge);
router.get("/user", protect, getUserRecharges);
router.get("/plans", getAllPlans);
router.post("/plans", createPlan);
router.put("/plans/:id", updatePlan);
router.delete("/plans/:id", deletePlan);
router.get("/admin/users", getAllUsers);
router.get("/admin/transactions", getAllRecharges);

export default router;
