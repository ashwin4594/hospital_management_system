import express from "express";
import {
  bookAppointment,
  getMyAppointments,
  uploadReport,
  getMyReports,
  makePayment,
  getMyPayments
} from "../controllers/patientController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import multer from "multer";

// File Upload Config
const storage = multer.diskStorage({
  destination: "./uploads/reports",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

const router = express.Router();

// Patient must be logged in
router.post("/book-appointment", authMiddleware, bookAppointment);
router.get("/my-appointments", authMiddleware, getMyAppointments);

router.post("/upload-report", authMiddleware, upload.single("file"), uploadReport);
router.get("/my-reports", authMiddleware, getMyReports);

router.post("/make-payment", authMiddleware, makePayment);
router.get("/my-payments", authMiddleware, getMyPayments);

export default router;
