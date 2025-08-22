export interface User {
  userId: string;
  stakedPUMPHistory: number[];
  participatedICOIds: string[];
  createdAt: string;
}

export interface ICOProject {
  projectId: string;
  projectName: string;
  tokenSymbol: string;
  allocationGoal: number;
  distributionDetails: string;
  liquidityDetails: string;
  launchDate: string;
  status: 'Upcoming' | 'Active' | 'Completed';
  projectOwnerAddress: string;
  description?: string;
  totalRaised?: number;
  participantCount?: number;
  minStakeRequired?: number;
}

export interface ParticipationRecord {
  recordId: string;
  userId: string;
  projectId: string;
  stakedAmount: number;
  allocatedAmount: number;
  contributionAmount: number;
  transactionHash: string;
}

export interface StakingTier {
  name: string;
  minStake: number;
  allocationMultiplier: number;
  benefits: string[];
}
