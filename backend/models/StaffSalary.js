import mongoose from "mongoose";

const salarySchema = new mongoose.Schema(
  {
    staff: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    month: String,
    amount: Number,
    status: { type: String, default: "Paid" }
  },
  { timestamps: true }
);

export default mongoose.model("StaffSalary", salarySchema);
