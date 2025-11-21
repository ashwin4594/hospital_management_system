import Appointment from "../models/Appointment.js";
import User from "../models/User.js";
import Payment from "../models/Payment.js";

// ------------------------------------------------------
// 1️⃣ Get all appointments for the logged-in doctor
// ------------------------------------------------------
export const getDoctorAppointments = async (req, res) => {
  try {
    const doctorId = req.user.id;

    const appointments = await Appointment.find({ doctor: doctorId })
      .populate("patient", "name email")
      .populate("doctor", "name email");

    res.json({ success: true, appointments });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------------------------------------------
// 2️⃣ Get all patients who booked this doctor
// ------------------------------------------------------
export const getDoctorPatients = async (req, res) => {
  try {
    const doctorId = req.user.id;

    const apps = await Appointment.find({ doctor: doctorId })
      .populate("patient", "name email age phone address");

    // Extract unique patients
    const patientMap = {};
    apps.forEach(app => {
      if (app.patient) {
        patientMap[app.patient._id] = app.patient;
      }
    });

    res.json({ success: true, patients: Object.values(patientMap) });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------------------------------------------
// 3️⃣ Get all payments for this doctor
// ------------------------------------------------------
export const getDoctorPayments = async (req, res) => {
  try {
    const doctorId = req.user.id;

    const payments = await Payment.find({ doctor: doctorId })
      .populate("patient", "name email")
      .populate("doctor", "name email");

    res.json({ success: true, payments });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
