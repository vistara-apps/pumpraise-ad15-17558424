
'use client';

import { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { type ICOProject } from '../types';
import { formatCurrency } from '../lib/constants';
import { X, DollarSign, Zap } from 'lucide-react';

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
  
  if (!isOpen) return null;

  const handleConfirm = () => {
    const investmentAmount = parseFloat(amount);
    if (investmentAmount > 0 && investmentAmount <= maxAllocation) {
      onConfirm(investmentAmount);
      setAmount('');
      onClose();
    }
  };

  const numAmount = parseFloat(amount) || 0;
  const isValidAmount = numAmount > 0 && numAmount <= maxAllocation;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-md animate-slide-up">
        <Card variant="withHeader"
          header={
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-heading2">Participate in {ico.projectName}</h2>
                <div className="text-caption text-text-secondary">{ico.tokenSymbol}</div>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          }
        >
          <div className="space-y-lg">
            {/* Investment Details */}
            <div className="bg-bg rounded-md p-md space-y-sm">
              <div className="flex justify-between">
                <span className="text-body">Your Max Allocation</span>
                <span className="text-body font-medium text-success">
                  {formatCurrency(maxAllocation)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-body">Token Price</span>
                <span className="text-body font-medium">
                  ${ico.liquidityDetails.initialPrice}
                </span>
              </div>
              {numAmount > 0 && (
                <div className="flex justify-between border-t border-text-secondary/10 pt-sm">
                  <span className="text-body font-medium">Tokens You'll Receive</span>
                  <span className="text-body font-medium text-primary">
                    {(numAmount / ico.liquidityDetails.initialPrice).toLocaleString()} {ico.tokenSymbol}
                  </span>
                </div>
              )}
            </div>

            {/* Amount Input */}
            <div className="space-y-md">
              <div className="text-body font-medium">Investment Amount (USDC)</div>
              <Input
                placeholder={`Max: ${formatCurrency(maxAllocation)}`}
                value={amount}
                onChange={setAmount}
                type="number"
                icon={<DollarSign className="w-4 h-4" />}
              />
              {numAmount > maxAllocation && (
                <div className="text-caption text-danger">
                  Amount exceeds your maximum allocation
                </div>
              )}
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
                    onClick={() => setAmount(quickAmount.toString())}
                  >
                    {percent}%
                  </Button>
                );
              })}
            </div>

            {/* Confirmation */}
            <div className="flex space-x-md">
              <Button variant="outline" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button 
                onClick={handleConfirm} 
                disabled={!isValidAmount}
                className="flex-1"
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
