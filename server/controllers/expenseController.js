const Expense = require('../models/Expense');
const Budget = require('../models/Budget');

exports.addExpense = async (req, res) => {
  try {
    const expense = new Expense(req.body);
    await expense.save();
    res.status(201).json(expense);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.setBudget = async (req, res) => {
  try {
    const { monthlyBudget, month } = req.body;
    const budget = new Budget({ monthlyBudget, month });
    await budget.save();
    res.status(201).json(budget);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.clearAllData = async (req, res) => {
  try {
    await Expense.deleteMany({});
    await Budget.deleteMany({});
    res.json({ message: "All data cleared successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




exports.getPrediction = async (req, res) => {
  try {
    const { month } = req.query;
    const budget = await Budget.findOne({ month });

    if (!budget) {
      return res.status(404).json({ error: "No budget found for this month" });
    }

    const expenses = await Expense.find();
    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
    const currentDay = new Date().getDate();
    const avgDailySpend = totalSpent / currentDay;
    const projectedSpend = avgDailySpend * 30;
    const overspendDate = Math.floor(budget.monthlyBudget / avgDailySpend);

    res.json({
      _id: budget._id,
      monthlyBudget: budget.monthlyBudget,
      month: budget.month,
      totalSpent,
      avgDailySpend,
      projectedSpend,
      overspendDate,
      warning: projectedSpend > budget.monthlyBudget
        ? `⚠️ At this rate, you'll overspend by the ${overspendDate}th`
        : `✅ You're on track!`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
