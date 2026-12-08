import Project from '../models/Project.js';
import Task from '../models/Task.js';
import AppError from '../utils/AppError.js';

// Find a project belonging to the current workspace.
async function findWorkspaceProject(projectId, workspaceId) {
  const project = await Project.findOne({
    _id: projectId,
    workspace: workspaceId,
  });

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  return project;
}

// Find a task belonging to a project in the current workspace.
async function findWorkspaceTask(taskId, workspaceId) {
  const task = await Task.findById(taskId);

  if (!task) {
    throw new AppError('Task not found', 404);
  }

  const project = await Project.exists({
    _id: task.project,
    workspace: workspaceId,
  });

  if (!project) {
    throw new AppError('Task not found', 404);
  }

  return task;
}

// Create a task inside a workspace project.
export async function createTask(req, res) {
  const project = await findWorkspaceProject(
    req.params.projectId,
    req.workspace._id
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

// Get all tasks belonging to a workspace project.
export async function getTasks(req, res) {
  const project = await findWorkspaceProject(
    req.params.projectId,
    req.workspace._id
  );

  const tasks = await Task.find({
    project: project._id,
  }).sort({ createdAt: -1 });

  res.json({ success: true, tasks });
}

// Get one task from the current workspace.
export async function getTask(req, res) {
  const task = await findWorkspaceTask(
    req.params.id,
    req.workspace._id
  );

  res.json({ success: true, task });
}

// Update an existing workspace task.
export async function updateTask(req, res) {
  const task = await findWorkspaceTask(
    req.params.id,
    req.workspace._id
  );

  const allowedFields = [
    'title',
    'description',
    'status',
    'priority',
    'dueDate',
  ];

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      task[field] =
        field === 'dueDate' && !req.body[field]
          ? null
          : req.body[field];
    }
  });

  await task.save();

  res.json({ success: true, task });
}

// Delete a workspace task.
export async function deleteTask(req, res) {
  const task = await findWorkspaceTask(
    req.params.id,
    req.workspace._id
  );

  await task.deleteOne();

  res.json({
    success: true,
    message: 'Task deleted successfully',
  });
}
