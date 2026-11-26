import { useId } from 'react';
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