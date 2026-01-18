const express = require('express');
const { body, validationResult } = require('express-validator');
const Task = require('../models/Task');
const auth = require('../middleware/auth');
const { metrics } = require('../middleware/metrics');

const router = express.Router();

// All task routes require authentication
router.use(auth);

// Validation middleware
const taskValidation = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Title must be between 1 and 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters'),
  body('status')
    .optional()
    .isIn(['TODO', 'IN_PROGRESS', 'DONE'])
    .withMessage('Status must be TODO, IN_PROGRESS, or DONE')
];

// GET /api/tasks - Get all tasks for authenticated user
router.get('/', async (req, res, next) => {
  try {
    const tasks = await Task.find({ userId: req.user._id })
      .sort({ createdAt: -1 });
    
    metrics.taskOperations.labels('fetch', 'success').inc();
    
    res.json({
      tasks,
      count: tasks.length
    });
  } catch (error) {
    metrics.taskOperations.labels('fetch', 'error').inc();
    next(error);
  }
});

// POST /api/tasks - Create new task
router.post('/', taskValidation, async (req, res, next) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { title, description, status } = req.body;

    const task = new Task({
      title,
      description: description || '',
      status: status || 'TODO',
      userId: req.user._id
    });

    await task.save();

    metrics.taskOperations.labels('create', 'success').inc();

    res.status(201).json({
      message: 'Task created successfully',
      task
    });
  } catch (error) {
    metrics.taskOperations.labels('create', 'error').inc();
    next(error);
  }
});

// PUT /api/tasks/:id - Update task
router.put('/:id', taskValidation, async (req, res, next) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { title, description, status } = req.body;
    const taskId = req.params.id;

    // Find task and ensure it belongs to the authenticated user
    const task = await Task.findOne({ _id: taskId, userId: req.user._id });
    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    // Update task
    const updatedTask = await Task.findOneAndUpdate(
      { _id: taskId, userId: req.user._id },
      {
        title: title || task.title,
        description: description !== undefined ? description : task.description,
        status: status || task.status,
        updatedAt: Date.now()
      },
      { new: true, runValidators: true }
    );

    res.json({
      message: 'Task updated successfully',
      task: updatedTask
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', async (req, res, next) => {
  try {
    const taskId = req.params.id;

    // Find and delete task (ensure it belongs to the authenticated user)
    const task = await Task.findOneAndDelete({ _id: taskId, userId: req.user._id });
    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    res.json({
      message: 'Task deleted successfully',
      task
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;