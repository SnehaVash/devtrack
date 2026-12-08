
import Project from '../models/Project.js';
import AppError from '../utils/AppError.js';
import Task from '../models/Task.js';
import WorkspaceMember from '../models/WorkspaceMember.js';

// Makes sure special regex characters in a search are matched literally.
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Finds a project belonging to the user's workspace.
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

// Gets the user's workspace membership.
async function getWorkspaceMembership(userId) {
  const membership = await WorkspaceMember.findOne({ user: userId });

  if (!membership) {
    throw new AppError('Workspace membership not found', 403);
  }

  return membership;
}

export async function createProject(req, res) {
  const { name, description, startDate, dueDate, status, priority } = req.body;

  const membership = await getWorkspaceMembership(req.user._id);

  const project = await Project.create({
    owner: req.user._id,
    workspace: membership.workspace,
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

  const membership = await getWorkspaceMembership(req.user._id);

  const filter = { workspace: membership.workspace };

  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  if (search && search.trim()) {
    filter.name = {
      $regex: escapeRegex(search.trim()),
      $options: 'i',
    };
  }

  const projects = await Project.find(filter).sort({ createdAt: -1 });

  res.json({ success: true, projects });
}

export async function getProject(req, res) {
  const membership = await getWorkspaceMembership(req.user._id);

  const project = await findWorkspaceProject(
    req.params.id,
    membership.workspace
  );

  res.json({ success: true, project });
}

export async function updateProject(req, res) {
  const membership = await getWorkspaceMembership(req.user._id);

  const project = await findWorkspaceProject(
    req.params.id,
    membership.workspace
  );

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
      project[field] =
        req.body[field] === '' &&
        (field === 'startDate' || field === 'dueDate')
          ? null
          : req.body[field];
    }
  });

  await project.save();

  res.json({ success: true, project });
}

export async function deleteProject(req, res) {
  const membership = await getWorkspaceMembership(req.user._id);

  const project = await findWorkspaceProject(
    req.params.id,
    membership.workspace
  );

  await Task.deleteMany({ project: project._id });
  await project.deleteOne();

  res.json({
    success: true,
    message: 'Project and its tasks deleted successfully',
  });
}
