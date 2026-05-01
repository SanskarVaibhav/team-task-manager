const Task = require("../models/Task");
const Project = require("../models/Project");

// CREATE TASK
const createTask = async (req, res) => {
  try {
    const { title, description, project, dueDate } = req.body;

    if (!title || !project) {
      return res.status(400).json({ message: "Title and project are required" });
    }

    const existingProject = await Project.findById(project);

    if (!existingProject) {
      return res.status(404).json({ message: "Project not found" });
    }

    // 🔐 Ownership check
    if (!existingProject.createdBy.equals(req.user.id)) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const task = await Task.create({
      title,
      description,
      project,
      dueDate,
      createdBy: req.user.id   // ✅ IMPORTANT
    });

    res.status(201).json(task);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// GET TASKS (FIXED)
const getTasks = async (req, res) => {
  try {
    const { project, status, search, page = 1 } = req.query;

    let filter = { createdBy: req.user.id };

    if (project) filter.project = project;
    if (status) filter.status = status;

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    const limit = 5;

    const tasks = await Task.find(filter)
      .populate("project", "name")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json(tasks);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};





// UPDATE TASK (FIXED)
const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const task = await Task.findById(req.params.id);    

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // 🔐 Ownership check
    if (!task.createdBy.equals(req.user.id)) {
      return res.status(403).json({ message: "Not authorized" });
    }

    task.status = status || task.status;

    const updatedTask = await task.save();

    res.json(updatedTask);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (!task.createdBy.equals(req.user.id)) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await task.deleteOne();

    res.json({ message: "Task deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTaskStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const total = await Task.countDocuments({ createdBy: userId });
    const completed = await Task.countDocuments({
      createdBy: userId,
      status: "done"
    });
    const pending = await Task.countDocuments({
      createdBy: userId,
      status: "todo"
    });

    res.json({ total, completed, pending });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTaskStatus,
  deleteTask,        // ✅ ADD
  getTaskStats       // ✅ ADD
};