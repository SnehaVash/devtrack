
import { useId, useState } from 'react';
import './Input.css';

export default function Input({
  label,
  error,
  as = 'input',
  options = [],
  className = '',
  ...rest
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const [showPassword, setShowPassword] = useState(false);

  const fieldProps = {
    id,
    className: `field__control ${error ? 'field__control--error' : ''}`,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    ...rest,
  };

  let control;

  if (as === 'textarea') {
    control = <textarea rows={4} {...fieldProps} />;
  } else if (as === 'select') {
    control = (
      <select {...fieldProps}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  } else if (rest.type === 'password') {
    control = (
      <div className="field__password-wrapper">
        <input
          {...fieldProps}
          type={showPassword ? 'text' : 'password'}
        />

        <button
          type="button"
          className="field__password-toggle"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          aria-pressed={showPassword}
        >
          {showPassword ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8" />
              <path d="M9.9 5.2A11 11 0 0121 12a11.8 11.8 0 01-4.2 4.8M6.2 6.2A11.8 11.8 0 003 12a11.8 11.8 0 005.4 5.7 10.8 10.8 0 005.6 1.1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      </div>
    );
  } else {
    control = <input {...fieldProps} />;
  }

  return (
    <div className={`field ${className}`}>
      {label && (
        <label htmlFor={id} className="field__label">
          {label}
        </label>
      )}

      {control}

      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  );
}
