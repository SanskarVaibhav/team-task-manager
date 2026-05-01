const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  updateTaskStatus,
  deleteTask,
  getTaskStats
} = require("../controllers/taskController");

const { protect } = require("../middleware/authMiddleware");

// (Optional debug logs)
console.log("createTask:", createTask);
console.log("getTasks:", getTasks);
console.log("updateTaskStatus:", updateTaskStatus);
console.log("deleteTask:", deleteTask);
console.log("getTaskStats:", getTaskStats);

// ✅ Routes (consistent usage)
router.post("/", protect, createTask);
router.get("/", protect, getTasks);
router.put("/:id", protect, updateTaskStatus);
router.delete("/:id", protect, deleteTask);
router.get("/stats", protect, getTaskStats);

module.exports = router;