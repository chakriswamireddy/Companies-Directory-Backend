const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  name: { type: String, required: true },
  industry: { type: String, required: true },
  location: { type: String, required: true },
  employees: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model("Company", companySchema);
