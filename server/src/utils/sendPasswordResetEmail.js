
import { Resend } from 'resend';
import env from '../config/env.js';

const resend = env.resendApiKey ? new Resend(env.resendApiKey) : null;

export default async function sendPasswordResetEmail({ to, resetUrl }) {
  // During development, allow testing without configuring Resend.
  if (!resend) {
    if (env.nodeEnv === 'development') {
      console.log(`Password reset link for ${to}: ${resetUrl}`);
      return;
    }

    throw new Error('Email service is not configured.');
  }

  const { error } = await resend.emails.send({
    from: env.emailFrom,
    to,
    subject: 'Reset your DevTrack password',
    html: `
      <h2>Reset your DevTrack password</h2>
      <p>We received a request to reset your password.</p>
      <p>
        <a href="${resetUrl}">Click here to reset your password</a>
      </p>
      <p>This link expires in 15 minutes.</p>
      <p>If you did not request this, you can safely ignore this email.</p>
      <p>— DevTrack Team</p>
    `,
  });

  if (error) {
    throw new Error('Unable to send password reset email.');
  }
}
