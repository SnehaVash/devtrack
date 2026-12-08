import { validationResult } from 'express-validator';
import AppError from '../utils/AppError.js';

export default function validate(validations) {
  return async (req, res, next) => {
  
    for (const validation of [].concat(validations)) {
      await validation.run(req);
    }

    const result = validationResult(req);

    if (result.isEmpty()) {
      return next();
    }

    const errors = result.array({ onlyFirstError: true }).map((error) => ({
      field: error.path,
      message: error.msg,
    }));

    next(new AppError('Validation failed', 400, errors));
  };
}