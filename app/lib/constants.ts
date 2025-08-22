import { ICOProject, StakingTier } from './types';

export const PUMP_TOKEN_ADDRESS = '0x1234567890123456789012345678901234567890';
export const USDC_TOKEN_ADDRESS = '0xA0b86a33E6441b8dB2B2B0b8b8b8b8b8b8b8b8b8';

export const STAKING_TIERS: StakingTier[] = [
  {
    name: 'Bronze',
    minStake: 100,
    allocationMultiplier: 1,
    benefits: ['Basic allocation access', 'Community updates']
  },
  {
    name: 'Silver',
    minStake: 500,
    allocationMultiplier: 2,
    benefits: ['2x allocation multiplier', 'Early access', 'Priority support']
  },
  {
    name: 'Gold',
    minStake: 1000,
    allocationMultiplier: 3,
    benefits: ['3x allocation multiplier', 'Exclusive projects', 'VIP support']
  },
  {
    name: 'Platinum',
    minStake: 5000,
    allocationMultiplier: 5,
    benefits: ['5x allocation multiplier', 'Private deals', 'Direct project access']
  }
];

export const MOCK_ICOS: ICOProject[] = [
  {
    projectId: '1',
    projectName: 'BaseSwap Protocol',
    tokenSymbol: 'BSP',
    allocationGoal: 1000000,
    distributionDetails: 'Fair launch with 30% to community, 20% to team, 50% to liquidity',
    liquidityDetails: 'Initial LP on Uniswap V3 with 80% of raised funds',
    launchDate: '2024-02-15',
    status: 'Active',
    projectOwnerAddress: '0x1234567890123456789012345678901234567890',
    description: 'Next-generation DEX built on Base with advanced AMM features',
    totalRaised: 750000,
    participantCount: 1250,
    minStakeRequired: 100
  },
  {
    projectId: '2',
    projectName: 'ChainLink Oracle',
    tokenSymbol: 'CLO',
    allocationGoal: 2000000,
    distributionDetails: 'Tiered distribution based on staking levels',
    liquidityDetails: 'Multi-DEX liquidity deployment across Base ecosystem',
    launchDate: '2024-03-01',
    status: 'Upcoming',
    projectOwnerAddress: '0x2345678901234567890123456789012345678901',
    description: 'Decentralized oracle network for Base chain applications',
    totalRaised: 0,
    participantCount: 0,
    minStakeRequired: 250
  },
  {
    projectId: '3',
    projectName: 'Base Gaming Hub',
    tokenSymbol: 'BGH',
    allocationGoal: 500000,
    distributionDetails: 'Gaming-focused allocation with play-to-earn mechanics',
    liquidityDetails: 'Gaming marketplace integration with instant liquidity',
    launchDate: '2024-01-20',
    status: 'Completed',
    projectOwnerAddress: '0x3456789012345678901234567890123456789012',
    description: 'Gaming ecosystem and marketplace for Base chain games',
    totalRaised: 500000,
    participantCount: 890,
    minStakeRequired: 50
  }
];

export const PLATFORM_FEE_PERCENTAGE = 2.5;
export const MIN_CONTRIBUTION_USDC = 10;
export const MAX_CONTRIBUTION_USDC = 10000;
