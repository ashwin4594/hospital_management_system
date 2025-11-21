import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    staff: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    reportTitle: { type: String, required: true },
    description: { type: String },
    fileUrl: { type: String }, // optional if you want file upload later
    date: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Report", reportSchema);
