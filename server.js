const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const prescriptionRoutes = require("./routes/prescriptionRoutes");

const app = express();
app.use(express.json());

app.use("/api/prescriptions", prescriptionRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to PrescriptionsDB");
    app.listen(process.env.PORT, () => {
      console.log(` Prescription Service running on port ${process.env.PORT}`);
    });
  })
  .catch(err => console.error(" DB Connection Error:", err));
