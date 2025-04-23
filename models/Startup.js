import mongoose from "mongoose";

const startupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  industry: { type: String, required: true },
  fundingStage: { type: String, required: true }, // Pre-seed, Seed, Series A, etc.
  website: { type: String },
  contactEmail: { type: String },
  founders: [{ name: String, role: String }], // Array of founders
  launchDate: { type: Date },
  logo: { type: String }, // URL of the logo
});

export default mongoose.models.Startup || mongoose.model("Startup", startupSchema);
