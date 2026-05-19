const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const {
  addComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaintStatus,
  deleteComplaint,
  searchByLocation,
} = require("../controllers/complaintController");
const { protect } = require("../middleware/authMiddleware");

// IMPORTANT: /search must be before /:id to avoid route conflict
// GET /api/complaints/search?location=Ghaziabad
router.get("/search", protect, searchByLocation);

// POST /api/complaints  (public — anyone can file)
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("title").notEmpty().withMessage("Title is required"),
    body("description").notEmpty().withMessage("Description is required"),
    body("category").notEmpty().withMessage("Category is required"),
    body("location").notEmpty().withMessage("Location is required"),
  ],
  addComplaint
);

// GET /api/complaints  (protected)
router.get("/", protect, getAllComplaints);

// GET /api/complaints/:id  (protected)
router.get("/:id", protect, getComplaintById);

// PUT /api/complaints/:id  (protected)
router.put("/:id", protect, updateComplaintStatus);

// DELETE /api/complaints/:id  (protected)
router.delete("/:id", protect, deleteComplaint);

module.exports = router;
