import AppError from './AppError.js';

// Turns errors from Mongoose / MongoDB into an AppError with a proper status code.
// Returns null for any other kind of error.
export default function handleMongooseError(err) {
  // A schema rule failed (required, maxlength, enum, ...)
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((fieldError) => ({
      field: fieldError.path,
      // A value of the wrong type (e.g. an invalid date) has a technical message, so replace it
      message:
        fieldError.name === 'CastError' ? `Invalid ${fieldError.path}` : fieldError.message,
    }));
    return new AppError('Validation failed', 400, errors);
  }

  // A value that cannot be converted, such as /api/projects/abc for an ObjectId
  if (err.name === 'CastError') {
    const field = err.path === '_id' ? 'id' : err.path;
    return new AppError(`Invalid ${field}`, 400);
  }

  // The unique index rejected a duplicate (code 11000), e.g. a second account with the same email
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'value';
    const name = field.charAt(0).toUpperCase() + field.slice(1);
    return new AppError(`${name} already exists`, 409);
  }

  return null;
}
