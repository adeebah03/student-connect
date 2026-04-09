const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  country: String,
  city: String,
  university: String,
  skills: [String],
  availability: String,
  rating: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("Student", studentSchema);