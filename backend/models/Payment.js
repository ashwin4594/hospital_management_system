import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    status: { type: String, default: "Paid" },
    date: { type: String },
    time: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
