const Project = require("../models/Project");

// Get All Projects
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Single Project

exports.getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project)
      return res.status(404).json({
        message: "Project not found",
      });

    res.json(project);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Add Project

exports.addProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);

    res.status(201).json(project);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Update Project

exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.json(project);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Delete Project

exports.deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);

    res.json({
      message: "Project Deleted Successfully",
    });
  } catch (err) {
    res.status(500).json(err);
  }
};