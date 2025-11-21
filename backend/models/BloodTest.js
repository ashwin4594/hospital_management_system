import mongoose from "mongoose";

const bloodTestSchema = new mongoose.Schema(
  {
    staff: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    testName: String,
    status: { type: String, default: "Pending" },
    reportFile: String
  },
  { timestamps: true }
);

export default mongoose.model("BloodTest", bloodTestSchema);
