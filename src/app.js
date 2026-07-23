const express = require('express');

const app = express();
app.use(express.json());

const expenseRoutes = require('./Routes/ExpenseRoutes');
app.use('/expenses', expenseRoutes);

module.exports = app;