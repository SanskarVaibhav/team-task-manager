const Project = require("../models/Project");
const User = require("../models/User");

// Create Project
exports.createProject = async (req, res) => {
  try {
    const project = await Project.create({
      name: req.body.name,
      description: req.body.description,
      createdBy: req.user.id,

      // ✅ creator should be first member
      members: [req.user.id]
    });

    res.status(201).json(project);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Projects
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      $or: [
        { createdBy: req.user.id },
        { members: req.user.id }
      ]
    }).populate("members", "name email");

    res.json(projects);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ADD MEMBER TO PROJECT
exports.addMember = async (req, res) => {
  try {
    const { email } = req.body;

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // 🔐 Only creator can add members
    if (!project.createdBy.equals(req.user.id)) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Prevent duplicate members
    if (project.members.includes(user._id)) {
      return res.status(400).json({ message: "User already a member" });
    }

    project.members.push(user._id);
    await project.save();

    res.json({ message: "Member added successfully", project });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};