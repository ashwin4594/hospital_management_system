import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

// ROUTES
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";

import adminRoutes from "./routes/adminRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import staffRoutes from "./routes/staffRoutes.js";
import receptionistRoutes from "./routes/receptionistRoutes.js";

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// CONNECT DATABASE
connectDB();

// AUTH ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// ROLE ROUTES
app.use("/api/admin", adminRoutes);
app.use("/api/doctor", doctorRoutes);
app.use("/api/patient", patientRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/receptionist", receptionistRoutes);
app.use("/api/staff", staffRoutes);

app.get("/", (req, res) => {
  res.send("Hospital Management System Backend Running...");
});

export default app;
