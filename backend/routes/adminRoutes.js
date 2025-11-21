import express from "express";
import { getAllUsers, getAllAppointments } from "../controllers/adminController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin endpoints
router.get("/users", authMiddleware, getAllUsers);
router.get("/appointments", authMiddleware, getAllAppointments);

export default router;
