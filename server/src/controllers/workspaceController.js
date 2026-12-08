
import Workspace from '../models/Workspace.js';
import WorkspaceMember from '../models/WorkspaceMember.js';

export async function getWorkspace(req, res) {
  const workspace = await Workspace.findById(req.workspace._id)
    .populate('createdBy', 'name email');

  res.json({ success: true, workspace });
}

export async function getWorkspaceMembers(req, res) {
  const members = await WorkspaceMember.find({
    workspace: req.workspace._id,
  })
    .populate('user', 'name email')
    .sort({ createdAt: 1 });

  res.json({ success: true, members });
}
