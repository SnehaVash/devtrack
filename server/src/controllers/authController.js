
import jwt from 'jsonwebtoken';
import { randomBytes, createHash } from 'node:crypto';
import env from '../config/env.js';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import sendPasswordResetEmail from '../utils/sendPasswordResetEmail.js';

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

// Request a password reset link.
export async function forgotPassword(req, res) {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (user) {
    const resetToken = randomBytes(32).toString('hex');

    // Store only the hash of the token, never the original token.
    user.resetPasswordToken = createHash('sha256')
      .update(resetToken)
      .digest('hex');

    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

    await user.save();

    const resetUrl = `${env.clientUrl}/reset-password/${resetToken}`;

    try {
      await sendPasswordResetEmail({ to: user.email, resetUrl });
    } catch (error) {
      // Remove the unusable token if email delivery fails.
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      await user.save();

      console.error('Password reset email failed:', error.message);
    }
  }

  // Same response whether or not the email exists.
  res.json({
    success: true,
    message: 'If an account with that email exists, you will receive a password reset link shortly.',
  });
}

// Verify the reset link and save the new password.
export async function resetPassword(req, res) {
  const hashedToken = createHash('sha256')
    .update(req.params.token)
    .digest('hex');

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  }).select('+resetPasswordToken +resetPasswordExpires');

  if (!user) {
    throw new AppError('Password reset link is invalid or has expired.', 400);
  }

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;

  // The existing User pre-save hook hashes the new password.
  await user.save();

  res.json({
    success: true,
    message: 'Password has been reset successfully. You can now log in.',
  });
}
