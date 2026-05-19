const { validationResult } = require("express-validator");
const Complaint = require("../models/Complaint");

// @route  POST /api/complaints
// @desc   Add a new complaint
// @access Public
const addComplaint = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const complaint = await Complaint.create(req.body);
    res.status(201).json({
      success: true,
      message: "Complaint registered successfully",
      complaint,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route  GET /api/complaints
// @desc   Get all complaints with optional category filter
// @access Protected
const getAllComplaints = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.status) filter.status = req.query.status;

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: complaints.length, complaints });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route  GET /api/complaints/:id
// @desc   Get a single complaint by ID
// @access Protected
const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res
        .status(404)
        .json({ success: false, message: "Complaint not found" });
    }
    res.json({ success: true, complaint });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route  PUT /api/complaints/:id
// @desc   Update complaint status
// @access Protected
const updateComplaintStatus = async (req, res) => {
  try {
    const { status, aiPriority, aiDepartment, aiSummary, aiResponse } =
      req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status, aiPriority, aiDepartment, aiSummary, aiResponse },
      { new: true, runValidators: true }
    );

    if (!complaint) {
      return res
        .status(404)
        .json({ success: false, message: "Complaint not found" });
    }

    res.json({
      success: true,
      message: "Complaint updated successfully",
      complaint,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route  DELETE /api/complaints/:id
// @desc   Delete a complaint
// @access Protected (Admin)
const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) {
      return res
        .status(404)
        .json({ success: false, message: "Complaint not found" });
    }
    res.json({ success: true, message: "Complaint deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route  GET /api/complaints/search?location=Ghaziabad
// @desc   Search complaints by location
// @access Protected
const searchByLocation = async (req, res) => {
  try {
    const { location } = req.query;
    if (!location) {
      return res
        .status(400)
        .json({ success: false, message: "Location query param required" });
    }

    const complaints = await Complaint.find({
      location: { $regex: location, $options: "i" },
    }).sort({ createdAt: -1 });

    res.json({ success: true, count: complaints.length, complaints });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  addComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaintStatus,
  deleteComplaint,
  searchByLocation,
};
