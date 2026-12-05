const ExamSchedule = require("../models/examScheduleModel");

// Get All Exams
const getExams = async (req, res) => {
  try {
    const exams = await ExamSchedule.find().sort({ date: 1 });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Exam
const getExam = async (req, res) => {
  try {
    const exam = await ExamSchedule.findById(req.params.id);

    if (!exam) {
      return res.status(404).json({
        message: "Exam not found",
      });
    }

    res.json(exam);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create Exam
const createExam = async (req, res) => {
  try {
    const exam = await ExamSchedule.create(req.body);
    res.status(201).json(exam);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update Exam
const updateExam = async (req, res) => {
  try {
    const exam = await ExamSchedule.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!exam) {
      return res.status(404).json({
        message: "Exam not found",
      });
    }

    res.json(exam);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete Exam
const deleteExam = async (req, res) => {
  try {
    const exam = await ExamSchedule.findById(req.params.id);

    if (!exam) {
      return res.status(404).json({
        message: "Exam not found",
      });
    }

    await exam.deleteOne();

    res.json({
      message: "Exam deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getExams,
  getExam,
  createExam,
  updateExam,
  deleteExam,
};