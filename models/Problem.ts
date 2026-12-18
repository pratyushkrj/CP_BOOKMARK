import mongoose, { Schema, models } from "mongoose";

const ProblemSchema = new Schema(
    {
        title: { type: String, required: true },
        platform: { type: String, required: true },
        notes: { type: String, default: "" },
        topic: { type: String, required: true },
        difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Medium" },
    },
    { timestamps: true }
);

const Problem = models.Problem || mongoose.model("Problem", ProblemSchema);
export default Problem;