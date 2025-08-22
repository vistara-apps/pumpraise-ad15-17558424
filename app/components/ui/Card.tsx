'use client';

import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'withHeader' | 'withFooter';
  className?: string;
  header?: ReactNode;
  footer?: ReactNode;
  role?: string;
  ariaLabel?: string;
}

export function Card({ 
  children, 
  variant = 'default', 
  className = '',
  header,
  footer,
  role,
  ariaLabel
}: CardProps) {
  // Base card classes with improved mobile responsiveness
  const baseCardClasses = 'bg-surface border border-white/10 rounded-lg shadow-card transition-shadow hover:shadow-lg';
  
  if (variant === 'withHeader') {
    return (
      <div 
        className={`${baseCardClasses} ${className}`}
        role={role}
        aria-label={ariaLabel}
      >
        {header && (
          <div className="px-lg py-lg sm:px-md sm:py-md border-b border-text-secondary/10">
            {header}
          </div>
        )}
        <div className="p-lg sm:p-md">
          {children}
        </div>
        {footer && (
          <div className="px-lg py-lg sm:px-md sm:py-md border-t border-text-secondary/10">
            {footer}
          </div>
        )}
      </div>
    );
  }

  return (
    <div 
      className={`${baseCardClasses} p-lg sm:p-md ${className}`}
      role={role}
      aria-label={ariaLabel}
    >
      {children}
      {footer && (
        <div className="mt-lg pt-lg sm:mt-md sm:pt-md border-t border-text-secondary/10">
          {footer}
        </div>
      )}
    </div>
  );
}
