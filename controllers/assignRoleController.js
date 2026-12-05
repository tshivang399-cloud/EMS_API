const AssignRole = require("../models/assignRoleModel");



const getAssignRoles = async (req, res) => {
  try {
    const assignments = await AssignRole.find()
      .populate("user", "name email")
      .populate("role", "name");

    res.status(200).json(assignments);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createAssignRole = async (req, res) => {
  try {
    const { user, role } = req.body;

    const assignRole = await AssignRole.create({
      user,
      role,
    });

    res.status(201).json({
      success: true,
      data: assignRole,
      message: "Role Assigned Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAssignRoleById = async (req, res) => {
  const assignRole = await AssignRole.findById(req.params.id);

  if (!assignRole) {
    return res.status(404).json({
      message: "AssignRole not found",
    });
  }

  res.json(assignRole);
};


const updateAssignRole = async (req, res) => {
  const assignRole = await AssignRole.findById(req.params.id);

  if (!assignRole) {
    return res.status(404).json({
      message: "AssignRole not found",
    });
  }

  const updatedAssignRole = await AssignRole.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedAssignRole);
};


const deleteAssignRole = async (req, res) => {
  const assignRole = await AssignRole.findById(req.params.id);

  if (!assignRole) {
    return res.status(404).json({
      message: "AssignRole not found",
    });
  }

  await assignRole.deleteOne();

  res.json({
    message: "AssignRole deleted successfully",
  });
};






module.exports = {
  getAssignRoles,
  createAssignRole,
  getAssignRoleById,
  updateAssignRole,
  deleteAssignRole,
};