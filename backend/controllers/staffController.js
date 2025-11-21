import Report from "../models/Report.js";

// ⭐ POST REPORT
export const postReport = async (req, res) => {
  try {
    const staffId = req.user.id;
    const { patientId, reportTitle, description } = req.body;

    const newReport = await Report.create({
      staff: staffId,
      patient: patientId,
      reportTitle,
      description,
      date: new Date().toLocaleDateString(),
    });

    res.json({ success: true, message: "Report added", report: newReport });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ⭐ GET ALL REPORTS CREATED BY STAFF
export const getStaffReports = async (req, res) => {
  try {
    const staffId = req.user.id;

    const reports = await Report.find({ staff: staffId })
      .populate("patient", "name email")
      .populate("staff", "name");

    res.json({ success: true, reports });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
