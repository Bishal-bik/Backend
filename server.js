const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let expenses = [
  {
    id: 1,
    title: 'Groceries',
    amount: 85.4,
    category: 'Food',
    date: '2026-07-20',
    note: 'Weekly grocery shop',
  },
  {
    id: 2,
    title: 'Streaming',
    amount: 12.99,
    category: 'Entertainment',
    date: '2026-07-19',
    note: 'Monthly subscription',
  },
  {
    id: 3,
    title: 'Electricity bill',
    amount: 55.6,
    category: 'Utilities',
    date: '2026-07-18',
    note: 'July bill',
  },
];

let nextId = 4;

app.get('/', (req, res) => {
  res.send('Budget Tracker API is running on port 5000');
});

app.get('/expenses', (req, res) => {
  res.status(200).json(expenses);
});

app.get('/expenses/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const expense = expenses.find((item) => item.id === id);

  if (!expense) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  res.status(200).json(expense);
});

app.post('/expenses', (req, res) => {
  const { title, amount, category, date, note } = req.body;

  if (!title || typeof amount !== 'number') {
    return res.status(400).json({ message: 'Title and numeric amount are required' });
  }

  const newExpense = {
    id: nextId++,
    title,
    amount,
    category: category || 'Other',
    date: date || new Date().toISOString().split('T')[0],
    note: note || '',
  };

  expenses.push(newExpense);
  res.status(201).json(newExpense);
});

app.put('/expenses/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const expenseIndex = expenses.findIndex((item) => item.id === id);

  if (expenseIndex === -1) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  expenses[expenseIndex] = { ...expenses[expenseIndex], ...req.body, id };
  res.status(200).json(expenses[expenseIndex]);
});

app.delete('/expenses/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const expenseIndex = expenses.findIndex((item) => item.id === id);

  if (expenseIndex === -1) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  const deletedExpense = expenses.splice(expenseIndex, 1);
  res.status(200).json(deletedExpense[0]);
});

app.listen(5000, () => {
  console.log('Budget Tracker API is running on port 5000');
});
