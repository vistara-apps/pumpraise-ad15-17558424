
'use client';

interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
  showLabel?: boolean;
  striped?: boolean;
}

export function ProgressBar({ 
  value, 
  max, 
  className = '', 
  showLabel = false,
  striped = false 
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);
  
  return (
    <div className={`space-y-1 ${className}`}>
      {showLabel && (
        <div className="flex justify-between text-caption text-text-secondary">
          <span>{value.toLocaleString()}</span>
          <span>{max.toLocaleString()}</span>
        </div>
      )}
      <div className="progress-bar">
        <div 
          className={`progress-fill ${striped ? 'bg-gradient-to-r from-primary to-accent' : ''}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="text-caption text-text-secondary text-center">
          {percentage.toFixed(1)}% Complete
        </div>
      )}
    </div>
  );
}
