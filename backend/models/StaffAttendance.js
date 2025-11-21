import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    staff: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: String,
    status: { type: String, default: "Present" }
  },
  { timestamps: true }
);

export default mongoose.model("StaffAttendance", attendanceSchema);
