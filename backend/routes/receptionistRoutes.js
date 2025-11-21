import express from "express";
import { getAllAppointments } from "../controllers/receptionistController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/appointments", authMiddleware, getAllAppointments);

export default router;
