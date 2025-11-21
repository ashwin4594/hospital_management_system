import express from "express";
import {
  getDoctorAppointments,
  getDoctorPatients,
  getDoctorPayments
} from "../controllers/doctorController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Doctor: must be logged in
router.get("/appointments", authMiddleware, getDoctorAppointments);
router.get("/patients", authMiddleware, getDoctorPatients);
router.get("/payments", authMiddleware, getDoctorPayments);

export default router;
