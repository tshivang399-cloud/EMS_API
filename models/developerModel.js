const mongoose = require("mongoose");

const developerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    experience: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      default:
        "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    },

    skills: [
      {
        name: String,
        percentage: Number,
      },
    ],

    stats: {
      completedProjects: Number,
      activeProjects: Number,
      totalTasks: Number,
    },

    projects: [
      {
        name: String,
        technology: String,
        status: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Developer", developerSchema);