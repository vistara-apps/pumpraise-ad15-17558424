
'use client';

import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { ProgressBar } from './ui/ProgressBar';
import { type ICOProject } from '../types';
import { formatCurrency, formatNumber } from '../lib/constants';
import { Clock, Users, Target, TrendingUp } from 'lucide-react';

interface ICOCardProps {
  ico: ICOProject;
  userStake: number;
  onParticipate: (projectId: string) => void;
}

export function ICOCard({ ico, userStake, onParticipate }: ICOCardProps) {
  const canParticipate = userStake >= ico.minStakeRequired;
  const daysUntilLaunch = Math.ceil((ico.launchDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  const progressPercentage = (ico.raisedAmount / ico.allocationGoal) * 100;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-success';
      case 'Upcoming': return 'text-warning';
      case 'Completed': return 'text-text-secondary';
      default: return 'text-text-secondary';
    }
  };

  return (
    <Card variant="withHeader"
      header={
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-heading2">{ico.projectName}</h3>
            <div className="flex items-center space-x-2 mt-sm">
              <span className="text-caption text-text-secondary">{ico.tokenSymbol}</span>
              <span className={`text-caption font-medium ${getStatusColor(ico.status)}`}>
                {ico.status}
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-caption text-text-secondary">Min Stake</div>
            <div className="text-body font-medium">{formatNumber(ico.minStakeRequired)} PUMP</div>
          </div>
        </div>
      }
    >
      <div className="space-y-lg">
        {/* Progress */}
        <div>
          <div className="flex justify-between mb-sm">
            <span className="text-caption text-text-secondary">Raised</span>
            <span className="text-caption text-text-secondary">Goal</span>
          </div>
          <ProgressBar 
            value={ico.raisedAmount} 
            max={ico.allocationGoal}
            striped={ico.status === 'Active'}
          />
          <div className="flex justify-between mt-sm">
            <span className="text-body font-medium text-success">
              {formatCurrency(ico.raisedAmount)}
            </span>
            <span className="text-body">{formatCurrency(ico.allocationGoal)}</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-md">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Users className="w-4 h-4 text-text-secondary" />
            </div>
            <div className="text-body font-medium">{formatNumber(ico.participantCount)}</div>
            <div className="text-caption text-text-secondary">Participants</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Target className="w-4 h-4 text-text-secondary" />
            </div>
            <div className="text-body font-medium">${ico.liquidityDetails.initialPrice}</div>
            <div className="text-caption text-text-secondary">Initial Price</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Clock className="w-4 h-4 text-text-secondary" />
            </div>
            <div className="text-body font-medium">
              {ico.status === 'Upcoming' ? `${daysUntilLaunch}d` : 'Live'}
            </div>
            <div className="text-caption text-text-secondary">
              {ico.status === 'Upcoming' ? 'Until Launch' : 'Status'}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-md border-t border-text-secondary/10">
          {!canParticipate ? (
            <div className="text-center">
              <div className="text-caption text-warning mb-2">
                Insufficient PUMP stake
              </div>
              <div className="text-caption text-text-secondary">
                Need {formatNumber(ico.minStakeRequired - userStake)} more PUMP to participate
              </div>
            </div>
          ) : (
            <Button 
              onClick={() => onParticipate(ico.projectId)}
              className="w-full"
              disabled={ico.status !== 'Active'}
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              {ico.status === 'Active' ? 'Participate Now' : 'Coming Soon'}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
