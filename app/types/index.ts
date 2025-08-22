
export interface User {
  userId: string;
  stakedPUMPHistory: StakeRecord[];
  participatedICOIds: string[];
  createdAt: Date;
}

export interface StakeRecord {
  amount: number;
  timestamp: Date;
  transactionHash: string;
}

export interface ICOProject {
  projectId: string;
  projectName: string;
  tokenSymbol: string;
  allocationGoal: number;
  distributionDetails: DistributionDetails;
  liquidityDetails: LiquidityDetails;
  launchDate: Date;
  status: 'Upcoming' | 'Active' | 'Completed';
  projectOwnerAddress: string;
  raisedAmount: number;
  participantCount: number;
  minStakeRequired: number;
}

export interface DistributionDetails {
  totalSupply: number;
  publicSalePercentage: number;
  liquidityPercentage: number;
  teamPercentage: number;
}

export interface LiquidityDetails {
  initialPrice: number;
  liquidityAmount: number;
  lockPeriod: number;
}

export interface ParticipationRecord {
  recordId: string;
  userId: string;
  projectId: string;
  stakedAmount: number;
  allocatedAmount: number;
  contributionAmount: number;
  transactionHash: string;
  timestamp: Date;
}

export interface StakingTier {
  tier: string;
  minStake: number;
  maxAllocation: number;
  priorityWeight: number;
}
