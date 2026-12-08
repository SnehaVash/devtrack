import env from '../config/env.js';
import handleMongooseError from '../utils/handleMongooseError.js';

export default function errorHandler(err, req, res, next) {
 
  if (res.headersSent) {
    return next(err);
  }
  
  err = handleMongooseError(err) || err;

  let statusCode = err.statusCode || err.status || 500;
  let message = err.message;

  if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON in request body';
  }

  if (statusCode >= 500) {
    console.error(err);
  }


  if (statusCode >= 500 && !err.isOperational && env.nodeEnv === 'production') {
    message = 'Something went wrong on our side';
  }

  const body = { success: false, message };

  if (err.isOperational && err.errors) {
    body.errors = err.errors;
  }

  if (env.nodeEnv !== 'production') {
    body.stack = err.stack;
  }

  res.status(statusCode).json(body);
}
