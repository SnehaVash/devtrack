import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';

export default async function protect(req, res, next) {
  // Expected header:  Authorization: Bearer <token>
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    throw new AppError('Not authenticated. Please log in.', 401);
  }
  const token = header.split(' ')[1];

  // jwt.verify throws on a bad or expired token. errorHandler would turn that into
  // a 500, so this is the one place we catch it and answer with a 401 instead.
  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
  } catch (error) {
    const message =
      error.name === 'TokenExpiredError'
        ? 'Session expired. Please log in again.'
        : 'Invalid token. Please log in again.';
    throw new AppError(message, 401);
  }

  // A valid token can outlive its user, so always check the user still exists
  const user = await User.findById(payload.id);
  if (!user) {
    throw new AppError('User no longer exists. Please log in again.', 401);
  }

  req.user = user;
  next();
}
