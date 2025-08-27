const express = require("express");
const Prescription = require("../models/Prescription");
const router = express.Router();

// Tạo đơn thuốc
router.post("/", async (req, res) => {
  try {
    const prescription = await Prescription.create(req.body);
    res.status(201).json(prescription);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Lấy danh sách đơn thuốc
router.get("/", async (req, res) => {
  const prescriptions = await Prescription.find();
  res.json(prescriptions);
});

// Lấy chi tiết đơn thuốc
router.get("/:id", async (req, res) => {
  const prescription = await Prescription.findById(req.params.id);
  if (!prescription) return res.status(404).json({ error: "Not found" });
  res.json(prescription);
});

// Cập nhật đơn thuốc
router.put("/:id", async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(prescription);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Xóa đơn thuốc
router.delete("/:id", async (req, res) => {
  await Prescription.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
