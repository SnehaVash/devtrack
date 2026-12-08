
import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import User from '../models/User.js';
import WorkspaceMember from '../models/WorkspaceMember.js';
import AppError from '../utils/AppError.js';

export default async function protect(req, res, next) {
  // Expected header: Authorization: Bearer <token>
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    throw new AppError('Not authenticated. Please log in.', 401);
  }

  const token = header.split(' ')[1];

  let payload;

  try {
    payload = jwt.verify(token, env.jwtSecret, {
      algorithms: ['HS256'],
    });
  } catch (error) {
    const message =
      error.name === 'TokenExpiredError'
        ? 'Session expired. Please log in again.'
        : 'Invalid token. Please log in again.';

    throw new AppError(message, 401);
  }

  // Check that the user still exists.
  const user = await User.findById(payload.id);

  if (!user) {
    throw new AppError('User no longer exists. Please log in again.', 401);
  }

  // Check that the user belongs to the shared workspace.
  const membership = await WorkspaceMember.findOne({
    user: user._id,
  }).populate('workspace');

  if (!membership) {
    throw new AppError('You are not a member of the workspace.', 403);
  }

  req.user = user;
  req.workspace = membership.workspace;
  req.workspaceMembership = membership;
  req.workspaceRole = membership.role;

  next();
}
