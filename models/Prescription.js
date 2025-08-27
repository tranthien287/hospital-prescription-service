const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema({
  patient: String,
  doctor: String,
  medicines: [{ name: String, dosage: String, quantity: Number }],
  date: Date,
  status: String,
});

module.exports = mongoose.model("Prescription", prescriptionSchema);
