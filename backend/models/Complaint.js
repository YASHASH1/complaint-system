const mongoose = require("mongoose");

const ComplaintSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
  },
  title: {
    type: String,
    required: [true, "Complaint title is required"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Complaint description is required"],
  },
  category: {
    type: String,
    required: [true, "Category is required"],
    enum: [
      "Water Supply",
      "Electricity",
      "Garbage",
      "Roads",
      "Sanitation",
      "Public Safety",
      "Other",
    ],
  },
  location: {
    type: String,
    required: [true, "Location is required"],
    trim: true,
  },
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Resolved", "Rejected"],
    default: "Pending",
  },
  // AI-generated fields
  aiPriority: {
    type: String,
    enum: ["Low", "Medium", "High", "Critical"],
    default: null,
  },
  aiDepartment: {
    type: String,
    default: null,
  },
  aiSummary: {
    type: String,
    default: null,
  },
  aiResponse: {
    type: String,
    default: null,
  },
  // Optional: link complaint to a registered user
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Complaint", ComplaintSchema);
