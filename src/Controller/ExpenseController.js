const ExpenseModel = require('../Models/ExpenseModel');

const getAllExpenses = async (req, res) => {
    try {
        const expenses = await ExpenseModel.find();
        console.log('Retrieved expenses:', expenses);
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving expenses', error });
    }
};

const getExpenseById = async (req, res) => {
    try {
        const expense = await ExpenseModel.findById(req.params.id);
        if (expense) {
            res.status(200).json(expense);
        } else {
            res.status(404).json({ message: 'Expense not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving expense', error });
    }
};

const createExpense = async (req, res) => {
    try {
        const newExpense = await ExpenseModel.create(req.body);
        res.status(201).json(newExpense);
    } catch (error) {
        res.status(500).json({ message: 'Error creating expense', error });
    }
};

const updateExpense = async (req, res) => {
    try {
        const updatedExpense = await ExpenseModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (updatedExpense) {
            res.status(200).json(updatedExpense);
        } else {
            res.status(404).json({ message: 'Expense not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error updating expense', error });
    }
};

const deleteExpense = async (req, res) => {
    try {
        const deletedExpense = await ExpenseModel.findByIdAndDelete(req.params.id);
        if (deletedExpense) {
            res.status(200).json(deletedExpense);
        } else {
            res.status(404).json({ message: 'Expense not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error deleting expense', error });
    }
};

module.exports = {
    getAllExpenses,
    getExpenseById,
    createExpense,
    updateExpense,
    deleteExpense
};