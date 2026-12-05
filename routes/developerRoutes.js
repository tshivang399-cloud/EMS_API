const express = require("express");

const router = express.Router();

const {
  getDeveloper,
  createDeveloper,
  updateDeveloper,
  deleteDeveloper,
} = require("../controllers/developerController");

router.get("/", getDeveloper);

router.post("/", createDeveloper);

router.put("/:id", updateDeveloper);

router.delete("/:id", deleteDeveloper);

module.exports = router;