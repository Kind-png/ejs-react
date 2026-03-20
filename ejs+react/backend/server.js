const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

let tasks = [
  { id: 1, title: "React Hooks action" },
  { id: 2, title: "Express API action" },
  { id: 3, title: "Combining front with back" }
];

app.use(cors({
  origin: 'http://localhost:5173'
}));
app.use(express.json());

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const newTask = {
    id: tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
    title: req.body.title
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.delete('/tasks/:id', (req, res) => {
  tasks = tasks.filter(task => task.id !== parseInt(req.params.id));
  res.status(204).send();
});

app.patch('/tasks/:id', (req, res) => {
  const taskIndex = tasks.findIndex(task => task.id === parseInt(req.params.id));
  if (taskIndex !== -1) {
    tasks[taskIndex].title = req.body.title;
    res.json(tasks[taskIndex]);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});