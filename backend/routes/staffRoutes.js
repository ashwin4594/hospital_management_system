import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
  postReport,
  getStaffReports,
} from "../controllers/staffController.js";

const router = express.Router();

// POST REPORT
router.post("/reports/add", authMiddleware, postReport);

// GET STAFF REPORTS
router.get("/reports", authMiddleware, getStaffReports);

export default router;
