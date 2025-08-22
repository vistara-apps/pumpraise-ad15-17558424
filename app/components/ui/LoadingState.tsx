'use client';

import { type ReactNode } from 'react';

interface LoadingStateProps {
  isLoading: boolean;
  children: ReactNode;
  loadingText?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function LoadingState({
  isLoading,
  children,
  loadingText = 'Loading...',
  className = '',
  size = 'md',
}: LoadingStateProps) {
  if (!isLoading) return <>{children}</>;

  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
  };

  return (
    <div className={`flex flex-col items-center justify-center py-lg ${className}`} aria-busy="true" role="status">
      <div className={`animate-spin rounded-full border-4 border-text-secondary/20 border-t-primary ${sizeClasses[size]}`} />
      {loadingText && (
        <div className="mt-md text-text-secondary">{loadingText}</div>
      )}
    </div>
  );
}

interface SkeletonProps {
  className?: string;
  height?: string;
  width?: string;
  rounded?: boolean;
}

export function Skeleton({
  className = '',
  height = 'h-6',
  width = 'w-full',
  rounded = true,
}: SkeletonProps) {
  return (
    <div 
      className={`animate-pulse bg-text-secondary/20 ${height} ${width} ${rounded ? 'rounded-md' : ''} ${className}`}
      aria-hidden="true"
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="card-default p-lg space-y-md" aria-hidden="true">
      <Skeleton height="h-6" width="w-3/4" />
      <Skeleton height="h-4" width="w-1/2" />
      <div className="space-y-sm">
        <Skeleton height="h-20" />
        <Skeleton height="h-10" />
      </div>
    </div>
  );
}

