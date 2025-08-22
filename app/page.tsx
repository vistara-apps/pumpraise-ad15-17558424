'use client';

import { useState, useEffect } from 'react';
import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from '@coinbase/onchainkit/minikit';
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from '@coinbase/onchainkit/identity';
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from '@coinbase/onchainkit/wallet';

import { StakingCard } from './components/StakingCard';
import { ICOCard } from './components/ICOCard';
import { PortfolioChart } from './components/PortfolioChart';
import { ParticipationModal } from './components/ParticipationModal';
import { Button } from './components/ui/Button';
import { Card } from './components/ui/Card';
import { ThemeToggle } from './components/ui/ThemeToggle';

import { MOCK_ICOS, STAKING_TIERS } from './lib/constants';
import { type ICOProject, type ParticipationRecord } from './types';
import { Plus, TrendingUp, Target, Users } from 'lucide-react';

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  
  // App State
  const [currentStake, setCurrentStake] = useState(1500);
  const [participations, setParticipations] = useState<ParticipationRecord[]>([]);
  const [selectedICO, setSelectedICO] = useState<ICOProject | null>(null);
  const [isParticipationModalOpen, setIsParticipationModalOpen] = useState(false);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = async () => {
    const result = await addFrame();
    setFrameAdded(Boolean(result));
  };

  const handleStake = (amount: number) => {
    setCurrentStake(prev => prev + amount);
    // Here you would integrate with smart contract
    console.log(`Staking ${amount} PUMP tokens`);
  };

  const handleParticipate = (projectId: string) => {
    const ico = MOCK_ICOS.find(i => i.projectId === projectId);
    if (ico) {
      setSelectedICO(ico);
      setIsParticipationModalOpen(true);
    }
  };

  const handleConfirmParticipation = (amount: number) => {
    if (selectedICO) {
      const newParticipation: ParticipationRecord = {
        recordId: Date.now().toString(),
        userId: 'user-1',
        projectId: selectedICO.projectId,
        stakedAmount: currentStake,
        allocatedAmount: amount,
        contributionAmount: amount,
        transactionHash: '0x' + Math.random().toString(16).slice(2),
        timestamp: new Date(),
      };
      
      setParticipations(prev => [...prev, newParticipation]);
      console.log(`Participating in ${selectedICO.projectName} with ${amount} USDC`);
    }
  };

  const currentTier = STAKING_TIERS.find(tier => currentStake >= tier.minStake) || STAKING_TIERS[0];
  
  const saveFrameButton = context && !context.client.added ? (
    <Button variant="ghost" size="sm" onClick={handleAddFrame}>
      <Plus className="w-4 h-4 mr-1" />
      Save
    </Button>
  ) : frameAdded ? (
    <div className="text-success text-caption animate-fade-in">Saved!</div>
  ) : null;

  const totalInvested = participations.reduce((sum, p) => sum + p.contributionAmount, 0);
  const activeICOs = MOCK_ICOS.filter(ico => ico.status === 'Active').length;
  const totalRaised = MOCK_ICOS.reduce((sum, ico) => sum + ico.raisedAmount, 0);

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <div className="max-w-3xl mx-auto px-4 py-lg">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-lg gap-md sm:gap-0">
          <div>
            <h1 className="text-display text-primary">PumpRaise</h1>
            <p className="text-caption text-text-secondary">Stake. Raise. Visualize.</p>
          </div>
          <div className="flex items-center space-x-md self-end sm:self-auto">
            <ThemeToggle />
            <Wallet>
              <ConnectWallet>
                <Name className="text-inherit" />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                  <EthBalance />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
            {saveFrameButton}
          </div>
        </header>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-lg mb-lg">
          <Card role="region" ariaLabel="Total Invested Statistics">
            <div className="flex items-center space-x-md">
              <div className="p-md bg-primary/20 rounded-lg">
                <TrendingUp className="w-6 h-6 text-primary" aria-hidden="true" />
              </div>
              <div>
                <div className="text-heading2">${totalInvested.toLocaleString()}</div>
                <div className="text-caption text-text-secondary">Total Invested</div>
              </div>
            </div>
          </Card>
          
          <Card role="region" ariaLabel="Active ICOs Statistics">
            <div className="flex items-center space-x-md">
              <div className="p-md bg-accent/20 rounded-lg">
                <Target className="w-6 h-6 text-accent" aria-hidden="true" />
              </div>
              <div>
                <div className="text-heading2">{activeICOs}</div>
                <div className="text-caption text-text-secondary">Active ICOs</div>
              </div>
            </div>
          </Card>
          
          <Card role="region" ariaLabel="Total Raised Statistics" className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center space-x-md">
              <div className="p-md bg-success/20 rounded-lg">
                <Users className="w-6 h-6 text-success" aria-hidden="true" />
              </div>
              <div>
                <div className="text-heading2">${(totalRaised / 1000000).toFixed(1)}M</div>
                <div className="text-caption text-text-secondary">Total Raised</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-lg">
            {/* Staking Card */}
            <StakingCard currentStake={currentStake} onStake={handleStake} />
            
            {/* ICO List */}
            <div className="space-y-lg">
              <h2 className="text-heading1" id="available-icos">Available ICOs</h2>
              <div className="space-y-lg" role="list" aria-labelledby="available-icos">
                {MOCK_ICOS.map(ico => (
                  <div key={ico.projectId} role="listitem">
                    <ICOCard
                      ico={ico}
                      userStake={currentStake}
                      onParticipate={handleParticipate}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Column */}
          <div className="space-y-lg mt-lg lg:mt-0">
            <PortfolioChart participations={participations} />
            
            {/* Recent Activity */}
            <Card 
              variant="withHeader"
              header={<h3 className="text-heading2" id="recent-activity">Recent Activity</h3>}
              role="region"
              ariaLabel="Recent Activity"
            >
              {participations.length === 0 ? (
                <div className="text-center py-lg text-text-secondary">
                  <TrendingUp className="w-8 h-8 mx-auto mb-md opacity-50" aria-hidden="true" />
                  <div className="text-body">No activity yet</div>
                  <div className="text-caption">Participate in an ICO to get started</div>
                </div>
              ) : (
                <div className="space-y-md" role="list" aria-labelledby="recent-activity">
                  {participations.slice(-3).reverse().map(participation => (
                    <div 
                      key={participation.recordId} 
                      className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-md border-b border-border-color last:border-b-0"
                      role="listitem"
                    >
                      <div>
                        <div className="text-body font-medium">Project {participation.projectId}</div>
                        <div className="text-caption text-text-secondary">
                          {participation.timestamp.toLocaleDateString()}
                        </div>
                      </div>
                      <div className="text-left sm:text-right mt-sm sm:mt-0">
                        <div className="text-body font-medium text-success">
                          ${participation.contributionAmount}
                        </div>
                        <div className="text-caption text-text-secondary">Invested</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-xxl pt-lg flex justify-center border-t border-border-color">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openUrl('https://base.org/builders/minikit')}
            ariaLabel="Learn more about Base MiniKit"
          >
            Built on Base with MiniKit
          </Button>
        </footer>
      </div>

      {/* Participation Modal */}
      <ParticipationModal
        ico={selectedICO!}
        isOpen={isParticipationModalOpen}
        onClose={() => setIsParticipationModalOpen(false)}
        onConfirm={handleConfirmParticipation}
        maxAllocation={currentTier.maxAllocation}
      />
    </div>
  );
}
