
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import AppError from '../utils/AppError.js';

// Find a project belonging to the logged-in user
async function findOwnedProject(projectId, ownerId) {
  const project = await Project.findOne({
    _id: projectId,
    owner: ownerId,
  });

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  return project;
}

// Find a task belonging to the logged-in user
async function findOwnedTask(taskId, ownerId) {
  const task = await Task.findOne({
    _id: taskId,
    owner: ownerId,
  });

  if (!task) {
    throw new AppError('Task not found', 404);
  }

  return task;
}

// Create a task inside an owned project
export async function createTask(req, res) {
  const project = await findOwnedProject(
    req.params.projectId,
    req.user._id
  );

  const { title, description, status, priority, dueDate } = req.body;

  const task = await Task.create({
    project: project._id,
    owner: project.owner,
    title,
    description,
    status,
    priority,
    dueDate,
  });

  res.status(201).json({ success: true, task });
}

// Get all tasks belonging to an owned project
export async function getTasks(req, res) {
  const project = await findOwnedProject(
    req.params.projectId,
    req.user._id
  );

  const tasks = await Task.find({
    project: project._id,
    owner: req.user._id,
  }).sort({ createdAt: -1 });

  res.json({ success: true, tasks });
}

// Get one task
export async function getTask(req, res) {
  const task = await findOwnedTask(req.params.id, req.user._id);

  res.json({ success: true, task });
}

// Update an existing task
export async function updateTask(req, res) {
  const task = await findOwnedTask(req.params.id, req.user._id);

  const allowedFields = [
    'title',
    'description',
    'status',
    'priority',
    'dueDate',
  ];

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      task[field] = field === 'dueDate' && !req.body[field]
        ? null
        : req.body[field];
    }
  });

  await task.save();

  res.json({ success: true, task });
}

// Delete a task
export async function deleteTask(req, res) {
  const task = await findOwnedTask(req.params.id, req.user._id);

  await task.deleteOne();

  res.json({
    success: true,
    message: 'Task deleted successfully',
  });
}
