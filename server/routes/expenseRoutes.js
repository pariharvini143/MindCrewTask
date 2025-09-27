const express = require('express');
const router = express.Router();
const {
  addExpense,
  getExpenses,
  setBudget,
  getPrediction,
  clearAllData 
} = require('../controllers/expenseController');

router.post('/expense', addExpense);
router.get('/expenses', getExpenses);
router.post('/budget', setBudget);
router.get('/predict', getPrediction); 
router.delete('/clear-all', clearAllData);


module.exports = router;

