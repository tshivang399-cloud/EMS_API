const Intern = require("../models/internModel");

// Get Intern
const getIntern = async (req, res) => {
  try {
    const intern = await Intern.findOne();

    res.json(intern);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Create Intern
const createIntern = async (req, res) => {
  try {
    const intern = await Intern.create(req.body);

    res.status(201).json(intern);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};

// Update Intern
const updateIntern = async (req, res) => {
  try {
    const intern = await Intern.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.json(intern);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};

// Delete Intern
const deleteIntern = async (req, res) => {
  try {
    await Intern.findByIdAndDelete(req.params.id);

    res.json({
      message: "Deleted Successfully",
    });
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};

module.exports = {
  getIntern,
  createIntern,
  updateIntern,
  deleteIntern,
};