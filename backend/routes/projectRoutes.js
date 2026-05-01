const express = require("express");
const router = express.Router();

const { 
  createProject, 
  getProjects,
  addMember   // ✅ ADD THIS
} = require("../controllers/projectController");

const { protect } = require("../middleware/authMiddleware");

// Existing routes
router.post("/", protect, createProject);
router.get("/", protect, getProjects);

// ✅ NEW ROUTE (ADD THIS)
router.post("/:id/add-member", protect, addMember);

module.exports = router;