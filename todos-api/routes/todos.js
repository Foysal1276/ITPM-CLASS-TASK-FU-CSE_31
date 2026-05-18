const express = require('express');
const fs = require('fs');
const router = express.Router();

const DATA_FILE = './todos.json';

// Helper: read/write JSON
const readTodos = () => JSON.parse(fs.readFileSync(DATA_FILE));
const writeTodos = (data) => fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

// Create Todo
router.post('/', (req, res) => {
  const todos = readTodos();
  const newTodo = { id: Date.now(), ...req.body };
  todos.push(newTodo);
  writeTodos(todos);
  res.status(201).json(newTodo);
});

module.exports = router;
