import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';

function createToken(userId) {
  return jwt.sign({ id: userId }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
}

export async function register(req, res) {
  const { name, email, password } = req.body;

  // A duplicate email is rejected by the unique index and becomes a 409 in errorHandler
  const user = await User.create({ name, email, password });

  // res.json() calls user.toJSON(), which removes the password
  res.status(201).json({ success: true, token: createToken(user._id), user });
}

export async function login(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');

  // Same message for "no such email" and "wrong password"
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }

  res.json({ success: true, token: createToken(user._id), user });
}

// protect has already loaded the user and put it on req.user
export function getMe(req, res) {
  res.json({ success: true, user: req.user });
}
