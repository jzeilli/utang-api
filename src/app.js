const express = require('express');
const { isPositive, applyPayment } = require('./logic');

const app = express();
app.use(express.json());

let records = []; // kept in memory: resets when the server restarts
let nextId = 1;

app.get('/health', (req, res) =>
  res.json({ status: 'healthy', version: process.env.GIT_SHA || 'local' }));

app.get('/api/utang', (req, res) => res.json(records));

app.post('/api/utang', (req, res) => {
  const { customer, amount } = req.body || {};
  if (typeof customer !== 'string' || !customer.trim() || !isPositive(amount))
    return res.status(400).json({ error: 'customer and positive amount are required' });
  const record = { id: nextId++, customer: customer.trim(), balance: amount };
  records.push(record);
  res.status(201).json(record);
});

function find(req, res, next) {
  req.record = records.find(r => r.id === Number(req.params.id));
  if (!req.record) return res.status(404).json({ error: 'not found' });
  next();
}

app.get('/api/utang/:id', find, (req, res) => res.json(req.record));

app.put('/api/utang/:id/pay', find, (req, res) => {
  try {
    req.record.balance = applyPayment(req.record.balance, (req.body || {}).amount);
    res.json(req.record);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.delete('/api/utang/:id', find, (req, res) => {
  records = records.filter(r => r !== req.record);
  res.status(204).end();
});

module.exports = app;
