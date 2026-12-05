const Developer = require("../models/developerModel");

// GET
const getDeveloper = async (req, res) => {
  try {
    const developer = await Developer.findOne();

    res.status(200).json(developer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE

const createDeveloper = async (req, res) => {
  try {
    const developer = await Developer.create(req.body);

    res.status(201).json(developer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE

const updateDeveloper = async (req, res) => {
  try {
    const developer = await Developer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(developer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE

const deleteDeveloper = async (req, res) => {
  try {
    await Developer.findByIdAndDelete(req.params.id);

    res.json({
      message: "Developer Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDeveloper,
  createDeveloper,
  updateDeveloper,
  deleteDeveloper,
};