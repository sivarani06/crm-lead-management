const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    company: { type: String, trim: true },
    source: {
      type: String,
      enum: ["Website", "Referral", "Cold Call", "Social Media", "Event", "Other"],
      default: "Other",
    },
    dealStage: {
      type: String,
      enum: ["New", "Contacted", "Qualified", "Proposal Sent", "Negotiation", "Won", "Lost"],
      default: "New",
    },
    dealValue: { type: Number, default: 0 },
    notes: { type: String, trim: true },
    assignedTo: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);
