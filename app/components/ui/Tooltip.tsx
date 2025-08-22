'use client';

import { useState, useRef, useEffect, type ReactNode } from 'react';
import { Info } from 'lucide-react';

interface TooltipProps {
  content: string;
  children: ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
  showIcon?: boolean;
}

export function Tooltip({
  content,
  children,
  position = 'top',
  className = '',
  showIcon = false,
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  
  // Position the tooltip
  useEffect(() => {
    if (!isVisible || !tooltipRef.current || !triggerRef.current) return;
    
    const tooltip = tooltipRef.current;
    const trigger = triggerRef.current;
    const triggerRect = trigger.getBoundingClientRect();
    
    // Default positioning
    let top = 0;
    let left = 0;
    
    switch (position) {
      case 'top':
        top = -tooltip.offsetHeight - 8;
        left = (trigger.offsetWidth - tooltip.offsetWidth) / 2;
        break;
      case 'bottom':
        top = trigger.offsetHeight + 8;
        left = (trigger.offsetWidth - tooltip.offsetWidth) / 2;
        break;
      case 'left':
        top = (trigger.offsetHeight - tooltip.offsetHeight) / 2;
        left = -tooltip.offsetWidth - 8;
        break;
      case 'right':
        top = (trigger.offsetHeight - tooltip.offsetHeight) / 2;
        left = trigger.offsetWidth + 8;
        break;
    }
    
    // Apply positioning
    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
    
    // Ensure tooltip stays within viewport
    const tooltipRect = tooltip.getBoundingClientRect();
    
    if (tooltipRect.left < 0) {
      tooltip.style.left = '0px';
    } else if (tooltipRect.right > window.innerWidth) {
      tooltip.style.left = `${trigger.offsetWidth - tooltip.offsetWidth}px`;
    }
    
    if (tooltipRect.top < 0) {
      tooltip.style.top = '0px';
    } else if (tooltipRect.bottom > window.innerHeight) {
      tooltip.style.top = `${trigger.offsetHeight - tooltip.offsetHeight}px`;
    }
  }, [isVisible, position]);
  
  // Handle keyboard accessibility
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && isVisible) {
      setIsVisible(false);
    }
    if ((e.key === 'Enter' || e.key === ' ') && !isVisible) {
      e.preventDefault();
      setIsVisible(true);
    }
  };
  
  return (
    <div 
      className={`inline-block relative ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
      onKeyDown={handleKeyDown}
      ref={triggerRef}
      tabIndex={0}
      role="tooltip"
      aria-describedby={isVisible ? 'tooltip-content' : undefined}
    >
      {showIcon ? (
        <div className="flex items-center cursor-help">
          {children}
          <Info className="w-3 h-3 ml-1 text-text-secondary" />
        </div>
      ) : (
        <div className="cursor-help">{children}</div>
      )}
      
      {isVisible && (
        <div
          id="tooltip-content"
          ref={tooltipRef}
          className="absolute z-50 bg-surface border border-white/20 rounded-md px-md py-sm text-sm text-text-primary shadow-lg max-w-xs"
          role="tooltip"
        >
          {content}
          <div 
            className={`absolute w-2 h-2 bg-surface border-t border-l border-white/20 transform rotate-45 ${
              position === 'bottom' ? 'top-[-5px]' : 
              position === 'top' ? 'bottom-[-5px] rotate-[225deg]' : 
              position === 'left' ? 'right-[-5px] rotate-[135deg]' : 
              'left-[-5px] rotate-[-45deg]'
            }`}
          />
        </div>
      )}
    </div>
  );
}

