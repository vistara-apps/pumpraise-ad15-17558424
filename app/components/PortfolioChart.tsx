
'use client';

import { Card } from './ui/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { type ParticipationRecord } from '../types';
import { BarChart3 } from 'lucide-react';

interface PortfolioChartProps {
  participations: ParticipationRecord[];
}

export function PortfolioChart({ participations }: PortfolioChartProps) {
  // Group participations by project
  const portfolioData = participations.reduce((acc, participation) => {
    const existing = acc.find(item => item.projectId === participation.projectId);
    if (existing) {
      existing.value += participation.contributionAmount;
    } else {
      acc.push({
        projectId: participation.projectId,
        name: `Project ${participation.projectId}`,
        value: participation.contributionAmount,
      });
    }
    return acc;
  }, [] as Array<{ projectId: string; name: string; value: number }>);

  const COLORS = ['hsl(210 86% 45%)', 'hsl(280 78% 50%)', 'hsl(145 63% 50%)', 'hsl(35 94% 50%)'];

  const totalInvested = portfolioData.reduce((sum, item) => sum + item.value, 0);

  if (portfolioData.length === 0) {
    return (
      <Card variant="withHeader"
        header={
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            <h2 className="text-heading2">Portfolio Distribution</h2>
          </div>
        }
      >
        <div className="text-center py-xl text-text-secondary">
          <BarChart3 className="w-12 h-12 mx-auto mb-md opacity-50" />
          <div className="text-body">No investments yet</div>
          <div className="text-caption">Start participating in ICOs to see your portfolio</div>
        </div>
      </Card>
    );
  }

  return (
    <Card variant="withHeader"
      header={
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            <h2 className="text-heading2">Portfolio Distribution</h2>
          </div>
          <div className="text-right">
            <div className="text-caption text-text-secondary">Total Invested</div>
            <div className="text-body font-medium text-success">
              ${totalInvested.toLocaleString()}
            </div>
          </div>
        </div>
      }
    >
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={portfolioData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              dataKey="value"
            >
              {portfolioData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
