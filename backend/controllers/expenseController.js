const Expense = require('../models/Expense');

// @desc    Get all expenses for logged in user
// @route   GET /expenses
// @access  Private
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id })
      .sort({ date: -1, createdAt: -1 }); // Latest first

    // Calculate summary data
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);

    // Category-wise summary
    const categoryMap = {};
    expenses.forEach((e) => {
      categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount;
    });
    const categorySummary = Object.entries(categoryMap).map(([category, amount]) => ({
      category,
      amount: parseFloat(amount.toFixed(2)),
    }));

    res.json({
      expenses,
      summary: {
        total: parseFloat(total.toFixed(2)),
        count: expenses.length,
        categorySummary,
      },
    });
  } catch (error) {
    console.error('Get expenses error:', error);
    res.status(500).json({ message: 'Error fetching expenses' });
  }
};

// @desc    Add new expense
// @route   POST /expenses
// @access  Private
const addExpense = async (req, res) => {
  try {
    const { amount, category, date, note } = req.body;

    if (!amount || !category || !date) {
      return res.status(400).json({ message: 'Amount, category, and date are required' });
    }

    if (isNaN(amount) || Number(amount) <= 0) {
      return res.status(400).json({ message: 'Amount must be a positive number' });
    }

    const expense = await Expense.create({
      user: req.user._id,
      amount: Number(amount),
      category,
      date: new Date(date),
      note: note || '',
    });

    res.status(201).json({ message: 'Expense added successfully', expense });
  } catch (error) {
    console.error('Add expense error:', error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: 'Error adding expense' });
  }
};

// @desc    Update expense
// @route   PUT /expenses/:id
// @access  Private
const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({ _id: req.params.id, user: req.user._id });

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    const { amount, category, date, note } = req.body;

    if (amount && (isNaN(amount) || Number(amount) <= 0)) {
      return res.status(400).json({ message: 'Amount must be a positive number' });
    }

    // Update fields
    expense.amount = amount ? Number(amount) : expense.amount;
    expense.category = category || expense.category;
    expense.date = date ? new Date(date) : expense.date;
    expense.note = note !== undefined ? note : expense.note;

    await expense.save();

    res.json({ message: 'Expense updated successfully', expense });
  } catch (error) {
    console.error('Update expense error:', error);
    res.status(500).json({ message: 'Error updating expense' });
  }
};

// @desc    Delete expense
// @route   DELETE /expenses/:id
// @access  Private
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    console.error('Delete expense error:', error);
    res.status(500).json({ message: 'Error deleting expense' });
  }
};

module.exports = { getExpenses, addExpense, updateExpense, deleteExpense };
