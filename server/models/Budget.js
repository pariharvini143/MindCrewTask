const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
  monthlyBudget: { type: Number, required: true },
  month: { type: String, required: true }, // e.g., "Sep 2025"
});

module.exports = mongoose.model('Budget', budgetSchema);
