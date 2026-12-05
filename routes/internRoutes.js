const express = require("express");

const router = express.Router();

const {
  getIntern,
  createIntern,
  updateIntern,
  deleteIntern,
} = require("../controllers/internController");

router.get("/", getIntern);

router.post("/", createIntern);

router.put("/:id", updateIntern);

router.delete("/:id", deleteIntern);

module.exports = router;