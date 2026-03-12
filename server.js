const express = require('express');
const app = express();
const PORT = 3000;

let todos = [];
let nextId = 1;

app.use(express.json());
app.use(express.static('public'));

app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const todo = { id: nextId++, text: req.body.text, completed: false };
  todos.push(todo);
  res.json(todo);
});

app.delete('/api/todos/:id', (req, res) => {
  todos = todos.filter(t => t.id !== parseInt(req.params.id));
  res.json({ success: true });
});

app.patch('/api/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (todo) todo.completed = req.body.completed;
  res.json(todo);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
