const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  college: {
    type: String,
    required: true
  },
  department: String,
  year: String
}, { timestamps: true });

module.exports = mongoose.model("Member", memberSchema);