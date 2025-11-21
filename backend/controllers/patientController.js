import Appointment from "../models/Appointment.js";
import Payment from "../models/Payment.js";
import Report from "../models/Report.js";

// ------------------------------------------------------
// 1️⃣ Book Appointment
// ------------------------------------------------------
export const bookAppointment = async (req, res) => {
  try {
    const patientId = req.user.id;
    const { doctor, date, time } = req.body;

    const appointment = await Appointment.create({
      patient: patientId,
      doctor,
      date,
      time,
      status: "Booked"
    });

    res.json({ success: true, message: "Appointment Booked", appointment });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------------------------------------------
// 2️⃣ Show My Appointments
// ------------------------------------------------------
export const getMyAppointments = async (req, res) => {
  try {
    const patientId = req.user.id;

    const apps = await Appointment.find({ patient: patientId })
      .populate("doctor", "name email")
      .populate("patient", "name email");

    res.json({ success: true, appointments: apps });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------------------------------------------
// 3️⃣ Upload Reports
// ------------------------------------------------------
export const uploadReport = async (req, res) => {
  try {
    const patientId = req.user.id;
    const file = req.file;

    const report = await Report.create({
      patient: patientId,
      filePath: file.path,
      originalName: file.originalname
    });

    res.json({ success: true, message: "Report Uploaded", report });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------------------------------------------
// 4️⃣ Show My Reports
// ------------------------------------------------------
export const getMyReports = async (req, res) => {
  try {
    const patientId = req.user.id;

    const reports = await Report.find({ patient: patientId });

    res.json({ success: true, reports });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------------------------------------------
// 5️⃣ Make Payment
// ------------------------------------------------------
export const makePayment = async (req, res) => {
  try {
    const patientId = req.user.id;
    const { doctor, amount } = req.body;

    const payment = await Payment.create({
      patient: patientId,
      doctor,
      amount,
      status: "Paid",
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString()
    });

    res.json({ success: true, message: "Payment Successful", payment });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------------------------------------------
// 6️⃣ Show My Payments
// ------------------------------------------------------
export const getMyPayments = async (req, res) => {
  try {
    const patientId = req.user.id;

    const payments = await Payment.find({ patient: patientId })
      .populate("doctor", "name email");

    res.json({ success: true, payments });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
