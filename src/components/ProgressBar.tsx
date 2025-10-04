interface ProgressBarProps {
  title: string;
  value: number;
  color?: 'blue' | 'teal' | 'violet';
}

const clampValue = (value: number) => {
  if (Number.isNaN(value)) {
    return 0;
  }
  return Math.min(Math.max(value, 0), 1);
};

function ProgressBar({ title, value, color = 'teal' }: ProgressBarProps) {
  const percent = clampValue(value) * 100;
  const fillClass = `progress-bar__fill progress-bar__fill--${color}`;

  return (
    <div className="progress-bar">
      <div className="progress-bar__header">
        <h3 className="progress-bar__title">{title}</h3>
        <span className="progress-bar__value">{percent.toFixed(0)}%</span>
      </div>
      <div className="progress-bar__track" aria-hidden="true">
        <div className={fillClass} style={{ width: `${percent}%` }} />
      </div>
      <span className="progress-bar__sr" role="status">
        {title}: {percent.toFixed(0)}% complete
      </span>
    </div>
  );
}

export default ProgressBar;
