'use client';

import { type ReactNode } from 'react';

interface InputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  type?: 'text' | 'number' | 'email' | 'password';
  icon?: ReactNode;
  className?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
  required?: boolean;
  ariaLabel?: string;
  min?: number;
  max?: number;
  step?: number;
  error?: string;
}

export function Input({
  placeholder,
  value,
  onChange,
  type = 'text',
  icon,
  className = '',
  disabled = false,
  name,
  id,
  required = false,
  ariaLabel,
  min,
  max,
  step,
  error,
}: InputProps) {
  // Generate a unique ID if not provided
  const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;
  
  return (
    <div className={`relative ${className}`}>
      {icon && (
        <div className="absolute left-md top-1/2 transform -translate-y-1/2 text-text-secondary">
          {icon}
        </div>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={disabled}
        name={name}
        id={inputId}
        required={required}
        aria-label={ariaLabel || placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        min={min}
        max={max}
        step={step}
        className={`input-field w-full min-h-[44px] ${icon ? 'pl-10' : ''} ${
          disabled ? 'opacity-50 cursor-not-allowed' : ''
        } ${error ? 'border-danger focus:border-danger' : ''}`}
      />
      
      {error && (
        <div 
          id={`${inputId}-error`}
          className="text-danger text-caption mt-sm"
          role="alert"
        >
          {error}
        </div>
      )}
    </div>
  );
}
