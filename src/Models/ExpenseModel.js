const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide an expense title'],
            trim: true,
            maxlength: 100,
        },
        amount: {
            type: Number,
            required: [true, 'Please provide an amount'],
            min: 0,
        },
        category: {
            type: String,
            trim: true,
            maxlength: 50,
            default: 'Other',
        },
        date: {
            type: Date,
            default: Date.now,
        },
        note: {
            type: String,
            trim: true,
            maxlength: 250,
            default: '',
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Expense', ExpenseSchema);