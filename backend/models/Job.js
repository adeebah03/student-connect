const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  pay: Number,
  city: String,
  country: String,
  category: String,
  employerName: String,
  status: {
    type: String,
    default: "open"
  }
});

module.exports = mongoose.model("Job", jobSchema);