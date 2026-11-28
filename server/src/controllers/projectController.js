import Project from '../models/Project.js';
import AppError from '../utils/AppError.js';
import Task from '../models/Task.js';

// Makes sure characters like . or * in a search are matched literally, not as a regex pattern
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// The one place that looks up a single project. It always filters by owner, so another
// user's project gives the same 404 as one that does not exist.
async function findOwnedProject(projectId, ownerId) {
  const project = await Project.findOne({ _id: projectId, owner: ownerId });
  if (!project) {
    throw new AppError('Project not found', 404);
  }
  return project;
}

export async function createProject(req, res) {
  const { name, description, startDate, dueDate, status, priority } = req.body;

  // The owner comes from the token, never from the request body
  const project = await Project.create({
    owner: req.user._id,
    name,
    description,
    startDate,
    dueDate,
    status,
    priority,
  });

  res.status(201).json({ success: true, project });
}

export async function getProjects(req, res) {
  const { status, priority, search } = req.query;

  const filter = { owner: req.user._id };
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (search && search.trim()) {
    filter.name = { $regex: escapeRegex(search.trim()), $options: 'i' };
  }

  const projects = await Project.find(filter).sort({ createdAt: -1 });

  res.json({ success: true, projects });
}

export async function getProject(req, res) {
  const project = await findOwnedProject(req.params.id, req.user._id);

  res.json({ success: true, project });
}


export async function updateProject(req, res) {
  const project = await findOwnedProject(req.params.id, req.user._id);

  const allowedFields = [
    'name',
    'description',
    'startDate',
    'dueDate',
    'status',
    'priority',
  ];

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      project[field] = req.body[field] === '' &&
        (field === 'startDate' || field === 'dueDate')
        ? null
        : req.body[field];
    }
  });

  await project.save();

  res.json({ success: true, project });
}

export async function deleteProject(req, res) {
  const project = await findOwnedProject(req.params.id, req.user._id);

  await Task.deleteMany({ project: project._id });
  await project.deleteOne();

  res.json({
    success: true,
    message: 'Project and its tasks deleted successfully',
  });
}

