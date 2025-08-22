
'use client';

import { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { STAKING_TIERS } from '../lib/constants';
import { Coins, TrendingUp, Shield } from 'lucide-react';

interface StakingCardProps {
  currentStake: number;
  onStake: (amount: number) => void;
}

export function StakingCard({ currentStake, onStake }: StakingCardProps) {
  const [stakeAmount, setStakeAmount] = useState('');
  
  const currentTier = STAKING_TIERS.find(tier => currentStake >= tier.minStake) || STAKING_TIERS[0];
  const nextTier = STAKING_TIERS.find(tier => tier.minStake > currentStake);

  const handleStake = () => {
    const amount = parseFloat(stakeAmount);
    if (amount > 0) {
      onStake(amount);
      setStakeAmount('');
    }
  };

  return (
    <Card variant="withHeader" 
      header={
        <div className="flex items-center space-x-2">
          <Shield className="w-5 h-5 text-primary" />
          <h2 className="text-heading2">PUMP Staking</h2>
        </div>
      }
    >
      <div className="space-y-lg">
        {/* Current Status */}
        <div className="grid grid-cols-2 gap-lg">
          <div className="text-center">
            <div className="text-caption text-text-secondary">Staked PUMP</div>
            <div className="text-heading1 text-primary">{currentStake.toLocaleString()}</div>
          </div>
          <div className="text-center">
            <div className="text-caption text-text-secondary">Current Tier</div>
            <div className="text-heading2" style={{ color: currentTier.color }}>
              {currentTier.tier}
            </div>
          </div>
        </div>

        {/* Tier Benefits */}
        <div className="bg-bg rounded-md p-md">
          <div className="text-caption text-text-secondary mb-sm">Tier Benefits</div>
          <div className="flex items-center justify-between">
            <span className="text-body">Max Allocation</span>
            <span className="text-body font-medium text-success">
              ${currentTier.maxAllocation.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between mt-sm">
            <span className="text-body">Priority Weight</span>
            <span className="text-body font-medium text-accent">
              {currentTier.priorityWeight}x
            </span>
          </div>
        </div>

        {/* Next Tier Preview */}
        {nextTier && (
          <div className="border border-text-secondary/20 rounded-md p-md">
            <div className="text-caption text-text-secondary mb-sm">Next Tier: {nextTier.tier}</div>
            <div className="text-body">
              Stake {(nextTier.minStake - currentStake).toLocaleString()} more PUMP to unlock:
            </div>
            <div className="mt-sm text-caption">
              • Max allocation: ${nextTier.maxAllocation.toLocaleString()}
              • Priority weight: {nextTier.priorityWeight}x
            </div>
          </div>
        )}

        {/* Staking Input */}
        <div className="space-y-md">
          <Input
            placeholder="Amount to stake"
            value={stakeAmount}
            onChange={setStakeAmount}
            type="number"
            icon={<Coins className="w-4 h-4" />}
          />
          <Button onClick={handleStake} className="w-full">
            <TrendingUp className="w-4 h-4 mr-2" />
            Stake PUMP
          </Button>
        </div>
      </div>
    </Card>
  );
}
