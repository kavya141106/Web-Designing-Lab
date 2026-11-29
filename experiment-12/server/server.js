/**
 * Experiment 12: MERN Full-Stack Server
 * Author: Kavya Agarwal (https://github.com/kavya141106)
 */

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mern_cloud_lab';

app.use(cors());
app.use(express.json());

// In-Memory store fallback ensures instant execution without mandatory running MongoDB instance
let inMemoryTasks = [
  { _id: '1', title: 'Deploy React frontend to Cloud CDN', priority: 'High', completed: true, createdAt: new Date() },
  { _id: '2', title: 'Configure MongoDB Atlas cluster connection string', priority: 'High', completed: false, createdAt: new Date() },
  { _id: '3', title: 'Provision Heroku Dyno / AWS App Runner container', priority: 'Normal', completed: false, createdAt: new Date() },
  { _id: '4', title: 'Run automated end-to-end integration tests', priority: 'Low', completed: false, createdAt: new Date() }
];

let Task = null;
let mongoose = null;

try {
  mongoose = require('mongoose');
  Task = require('./models/Task');
  mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 2500 })
    .then(() => console.log(' Connected to MongoDB Atlas / Local MongoDB successfully.'))
    .catch(() => console.log(' MongoDB not reachable; operating with synchronized In-Memory Store.'));
} catch (e) {
  console.log(' Running with integrated In-Memory fallback store.');
}

// Serve static React client files from root of experiment-12
app.use(express.static(path.join(__dirname, '..')));

// ================= RESTful API Routes =================

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'Healthy',
    platform: process.env.DYNO ? 'Heroku Dyno' : (process.env.AWS_REGION ? 'AWS Cloud' : 'Local Node Server'),
    database: (mongoose && mongoose.connection.readyState === 1) ? 'MongoDB Connected' : 'In-Memory Synchronized Store',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// 1. Get all tasks
app.get('/api/tasks', async (req, res) => {
  try {
    if (Task && mongoose?.connection?.readyState === 1) {
      const tasks = await Task.find().sort({ createdAt: -1 });
      return res.status(200).json(tasks);
    }
    return res.status(200).json(inMemoryTasks);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to retrieve tasks.' });
  }
});

// 2. Create new task
app.post('/api/tasks', async (req, res) => {
  try {
    const { title, priority } = req.body;
    if (!title) {
      return res.status(400).json({ error: 'Task title is required.' });
    }

    if (Task && mongoose?.connection?.readyState === 1) {
      const newTask = new Task({ title, priority: priority || 'Normal', completed: false });
      const saved = await newTask.save();
      return res.status(201).json(saved);
    }

    const newTask = {
      _id: Date.now().toString(),
      title,
      priority: priority || 'Normal',
      completed: false,
      createdAt: new Date()
    };
    inMemoryTasks.unshift(newTask);
    return res.status(201).json(newTask);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to create task.' });
  }
});

// 3. Update task (toggle completed)
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { completed, title, priority } = req.body;

    if (Task && mongoose?.connection?.readyState === 1) {
      const updated = await Task.findByIdAndUpdate(
        id,
        { $set: req.body },
        { new: true }
      );
      if (!updated) return res.status(404).json({ error: 'Task not found.' });
      return res.status(200).json(updated);
    }

    const task = inMemoryTasks.find(t => t._id === id);
    if (!task) return res.status(404).json({ error: 'Task not found.' });

    if (completed !== undefined) task.completed = completed;
    if (title !== undefined) task.title = title;
    if (priority !== undefined) task.priority = priority;

    return res.status(200).json(task);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to update task.' });
  }
});

// 4. Delete task
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (Task && mongoose?.connection?.readyState === 1) {
      const deleted = await Task.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ error: 'Task not found.' });
      return res.status(200).json({ success: true, message: 'Task deleted successfully.' });
    }

    const index = inMemoryTasks.findIndex(t => t._id === id);
    if (index === -1) return res.status(404).json({ error: 'Task not found.' });

    inMemoryTasks.splice(index, 1);
    return res.status(200).json({ success: true, message: 'Task deleted successfully.' });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to delete task.' });
  }
});

// Fallback to React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` Experiment 12: MERN Cloud Deployment Application`);
  console.log(` Server running at: http://localhost:${PORT}`);
  console.log(` Author: Kavya Agarwal (https://github.com/kavya141106)`);
  console.log(`=======================================================`);
});
