import AppError from '../utils/AppError.js';

export default function requireAdmin(req, res, next) {
  if (req.workspaceRole !== 'admin') {
    throw new AppError('Only workspace admins can perform this action.', 403);
  }

  next();
}
