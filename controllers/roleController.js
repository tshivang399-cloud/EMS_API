const Role = require("../models/roleModel");



const getRoles = async (req, res) => {
  const roles = await Role.find();
  res.json(roles);
};

const createRole = async (req, res) => {
  try {
    const { name } = req.body;

    

    const role = await Role.create({
      name,
    });

    res.status(201).json({
      success: true,
      message: "Role Registered",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getRoleById = async (req, res) => {
  const role = await Role.findById(req.params.id);

  if (!role) {
    return res.status(404).json({
      message: "Role not found",
    });
  }

  res.json(role);
};


const updateRole = async (req, res) => {
  const role = await Role.findById(req.params.id);

  if (!role) {
    return res.status(404).json({
      message: "Role not found",
    });
  }

  const updatedRole = await Role.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedRole);
};


const deleteRole = async (req, res) => {
  const role = await Role.findById(req.params.id);

  if (!role) {
    return res.status(404).json({
      message: "Role not found",
    });
  }

  await role.deleteOne();

  res.json({
    message: "Role deleted successfully",
  });
};






module.exports = {
  getRoles,
  createRole,
  getRoleById,
  updateRole,
  deleteRole,
};