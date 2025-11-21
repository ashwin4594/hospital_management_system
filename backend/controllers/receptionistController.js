import Appointment from "../models/Appointment.js";

export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().populate("patient").populate("doctor");
    res.json({ success: true, appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
