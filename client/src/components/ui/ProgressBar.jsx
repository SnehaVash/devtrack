import './ProgressBar.css';

export default function ProgressBar({ value, label, showValue = true }) {
  const percent = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <div className="progress">
      {(label || showValue) && (
        <div className="progress__meta">
          {label && <span className="progress__label">{label}</span>}
          {showValue && <span className="progress__value">{percent}%</span>}
        </div>
      )}
      <div
        className="progress__track"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
      >
        <div
          className={`progress__fill ${percent === 100 ? 'progress__fill--complete' : ''}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}