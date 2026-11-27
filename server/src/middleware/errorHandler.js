
import env from '../config/env.js';

export default function errorHandler(err, req, res, next) {
  // If a response has already started, Express must handle it.
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode || err.status || 500;
  let message = err.message;

  // Thrown by express.json() when the request body is not valid JSON
  if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON in request body';
  }

  if (statusCode >= 500) {
    console.error(err);
  }

  // Never leak the details of unexpected bugs in production
  if (statusCode >= 500 && !err.isOperational && env.nodeEnv === 'production') {
    message = 'Something went wrong on our side';
  }

  const body = { success: false, message };

  // Stack traces help while developing, but must not reach production clients
  if (env.nodeEnv !== 'production') {
    body.stack = err.stack;
  }

  res.status(statusCode).json(body);
}
