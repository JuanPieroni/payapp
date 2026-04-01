import mongoose from "mongoose"

const paymentSchema = new mongoose.Schema({
    email: { type: String, required: true },
    paymentId: { type: String, unique: true, sparse: true },
    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending",
    },
    token: { type: String, unique: true, sparse: true },
    accessGranted: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
})

export default mongoose.model("Payment", paymentSchema)
