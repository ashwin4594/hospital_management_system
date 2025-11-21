import Appointment from "../models/Appointment.js";

export const bookAppointment = async (req, res) => {
  try {
    const { patient, doctor, date, time } = req.body;

    const newAppointment = await Appointment.create({
      patient,
      doctor,
      date,
      time
    });

    return res.json({ success: true, appointment: newAppointment });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient")
      .populate("doctor");

    return res.json({ success: true, appointments });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
