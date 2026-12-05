const mongoose = require("mongoose");

const certificationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    provider: {
      type: String,
      required: true,
    },

    receiver: {
  type: String,
  required: true,
},

    date: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["Completed", "In Progress", "Pending"],
      default: "Pending",
    },

    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Certification", certificationSchema);