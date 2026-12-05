const Certification = require("../models/certificationModel");

// Get All Certifications
const getCertifications = async (req, res) => {
  try {
    const certifications = await Certification.find().sort({
      createdAt: -1,
    });

    res.json(certifications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Single Certification
const getCertification = async (req, res) => {
  try {
    const certification = await Certification.findById(req.params.id);

    if (!certification) {
      return res.status(404).json({
        message: "Certification not found",
      });
    }

    res.json(certification);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Create Certification
const createCertification = async (req, res) => {
  try {
    const certification = await Certification.create(req.body);

    res.status(201).json(certification);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// Update Certification
const updateCertification = async (req, res) => {
  try {
    const certification = await Certification.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!certification) {
      return res.status(404).json({
        message: "Certification not found",
      });
    }

    res.json(certification);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// Delete Certification
const deleteCertification = async (req, res) => {
  try {
    const certification = await Certification.findById(req.params.id);

    if (!certification) {
      return res.status(404).json({
        message: "Certification not found",
      });
    }

    await certification.deleteOne();

    res.json({
      message: "Certification deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getCertifications,
  getCertification,
  createCertification,
  updateCertification,
  deleteCertification,
};