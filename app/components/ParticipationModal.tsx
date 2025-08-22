'use client';

import { useState, useEffect, useRef } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { type ICOProject } from '../types';
import { formatCurrency } from '../lib/constants';
import { X, DollarSign, Zap, Info } from 'lucide-react';

interface ParticipationModalProps {
  ico: ICOProject;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (amount: number) => void;
  maxAllocation: number;
}

export function ParticipationModal({ 
  ico, 
  isOpen, 
  onClose, 
  onConfirm, 
  maxAllocation 
}: ParticipationModalProps) {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const initialFocusRef = useRef<HTMLInputElement>(null);
  
  // Handle escape key press to close modal
  useEffect(() => {
    if (!isOpen) return;
    
    const handleEscapeKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleEscapeKey);
    
    // Focus trap and initial focus
    if (initialFocusRef.current) {
      initialFocusRef.current.focus();
    }
    
    // Prevent body scrolling when modal is open
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);
  
  // Handle click outside to close modal
  useEffect(() => {
    if (!isOpen) return;
    
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);
  
  if (!isOpen) return null;

  const handleConfirm = () => {
    const investmentAmount = parseFloat(amount);
    
    if (!amount) {
      setError('Please enter an investment amount');
      return;
    }
    
    if (investmentAmount <= 0) {
      setError('Amount must be greater than 0');
      return;
    }
    
    if (investmentAmount > maxAllocation) {
      setError(`Amount exceeds your maximum allocation of ${formatCurrency(maxAllocation)}`);
      return;
    }
    
    onConfirm(investmentAmount);
    setAmount('');
    setError(null);
    onClose();
  };

  const numAmount = parseFloat(amount) || 0;
  const isValidAmount = numAmount > 0 && numAmount <= maxAllocation;
  
  // Calculate tokens to receive
  const tokensToReceive = numAmount > 0 
    ? (numAmount / parseFloat(ico.liquidityDetails.initialPrice)).toLocaleString(undefined, {
        maximumFractionDigits: 4
      })
    : '0';

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="w-full max-w-md animate-slide-up my-8"
        ref={modalRef}
      >
        <Card 
          variant="withHeader"
          className="max-h-[90vh] overflow-y-auto"
          header={
            <div className="flex items-center justify-between">
              <div>
                <h2 id="modal-title" className="text-heading2">Participate in {ico.projectName}</h2>
                <div className="text-caption text-text-secondary">{ico.tokenSymbol}</div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onClose}
                ariaLabel="Close modal"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          }
        >
          <div className="space-y-lg">
            {/* Investment Details */}
            <div className="bg-bg rounded-md p-md space-y-sm">
              <div className="flex justify-between items-center">
                <span className="text-body flex items-center">
                  Your Max Allocation
                  <span className="inline-block ml-1 cursor-help" title="Maximum amount you can invest based on your staking tier">
                    <Info className="w-3 h-3 text-text-secondary" />
                  </span>
                </span>
                <span className="text-body font-medium text-success">
                  {formatCurrency(maxAllocation)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body flex items-center">
                  Token Price
                  <span className="inline-block ml-1 cursor-help" title="Initial price per token at launch">
                    <Info className="w-3 h-3 text-text-secondary" />
                  </span>
                </span>
                <span className="text-body font-medium">
                  ${ico.liquidityDetails.initialPrice}
                </span>
              </div>
              <div className="flex justify-between items-center border-t border-text-secondary/10 pt-sm">
                <span className="text-body font-medium flex items-center">
                  Tokens You'll Receive
                  <span className="inline-block ml-1 cursor-help" title="Estimated number of tokens based on your investment">
                    <Info className="w-3 h-3 text-text-secondary" />
                  </span>
                </span>
                <span className="text-body font-medium text-primary">
                  {tokensToReceive} {ico.tokenSymbol}
                </span>
              </div>
            </div>

            {/* Amount Input */}
            <div className="space-y-md">
              <label htmlFor="investment-amount" className="text-body font-medium">
                Investment Amount (USDC)
              </label>
              <Input
                id="investment-amount"
                placeholder={`Max: ${formatCurrency(maxAllocation)}`}
                value={amount}
                onChange={(value) => {
                  setAmount(value);
                  setError(null);
                }}
                type="number"
                icon={<DollarSign className="w-4 h-4" />}
                min={0}
                max={maxAllocation}
                step={0.01}
                required
                error={error || undefined}
                ref={initialFocusRef}
              />
            </div>

            {/* Quick Amount Buttons */}
            <div className="grid grid-cols-3 gap-md">
              {[25, 50, 100].map(percent => {
                const quickAmount = (maxAllocation * percent) / 100;
                return (
                  <Button
                    key={percent}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setAmount(quickAmount.toFixed(2));
                      setError(null);
                    }}
                    ariaLabel={`Set amount to ${percent}% of maximum allocation`}
                  >
                    {percent}%
                  </Button>
                );
              })}
            </div>

            {/* Confirmation */}
            <div className="flex flex-col sm:flex-row space-y-md sm:space-y-0 sm:space-x-md">
              <Button 
                variant="outline" 
                onClick={onClose} 
                className="w-full sm:flex-1"
                ariaLabel="Cancel participation"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleConfirm} 
                disabled={!isValidAmount}
                className="w-full sm:flex-1"
                type="submit"
                ariaLabel="Confirm participation"
              >
                <Zap className="w-4 h-4 mr-2" />
                Participate
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
