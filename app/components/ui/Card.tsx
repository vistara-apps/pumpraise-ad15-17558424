
'use client';

import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'withHeader' | 'withFooter';
  className?: string;
  header?: ReactNode;
  footer?: ReactNode;
}

export function Card({ 
  children, 
  variant = 'default', 
  className = '',
  header,
  footer 
}: CardProps) {
  if (variant === 'withHeader') {
    return (
      <div className={`card-with-header ${className}`}>
        {header && (
          <div className="px-lg py-lg border-b border-text-secondary/10">
            {header}
          </div>
        )}
        <div className="p-lg">
          {children}
        </div>
        {footer && (
          <div className="px-lg py-lg border-t border-text-secondary/10">
            {footer}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`card-default ${className}`}>
      {children}
      {footer && (
        <div className="mt-lg pt-lg border-t border-text-secondary/10">
          {footer}
        </div>
      )}
    </div>
  );
}
