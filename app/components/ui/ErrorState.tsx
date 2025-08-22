'use client';

import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'An error occurred while loading data. Please try again.',
  onRetry,
  className = '',
}: ErrorStateProps) {
  return (
    <div 
      className={`flex flex-col items-center justify-center text-center p-lg ${className}`}
      role="alert"
      aria-live="assertive"
    >
      <div className="bg-danger/20 p-md rounded-full mb-md">
        <AlertTriangle className="h-8 w-8 text-danger" />
      </div>
      <h3 className="text-heading2 mb-sm">{title}</h3>
      <p className="text-text-secondary mb-lg max-w-md">{message}</p>
      
      {onRetry && (
        <Button onClick={onRetry} variant="primary">
          <RefreshCw className="w-4 h-4 mr-2" />
          Try Again
        </Button>
      )}
    </div>
  );
}

interface InlineErrorProps {
  message: string;
  className?: string;
}

export function InlineError({ message, className = '' }: InlineErrorProps) {
  return (
    <div 
      className={`flex items-center text-danger text-caption mt-sm ${className}`}
      role="alert"
    >
      <AlertTriangle className="w-3 h-3 mr-1 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
}

