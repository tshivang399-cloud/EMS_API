const express = require("express");
const router = express.Router();

const {
  getAssignRoles,
  createAssignRole,
  getAssignRoleById,
  updateAssignRole,
  deleteAssignRole,
} = require("../controllers/assignRoleController");

router.get("/", getAssignRoles);
router.post("/", createAssignRole);
router.get("/:id", getAssignRoleById);
router.put("/:id", updateAssignRole);
router.delete("/:id", deleteAssignRole);


module.exports = router;