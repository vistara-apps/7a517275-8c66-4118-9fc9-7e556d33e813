'use client';

import { Shield, Menu, User } from 'lucide-react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name } from '@coinbase/onchainkit/identity';

interface HeaderProps {
  variant?: 'default';
}

export function Header({ variant = 'default' }: HeaderProps) {
  return (
    <header className="glass-card p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gradient">RightsGuard</h1>
            <p className="text-sm text-white text-opacity-70">Know your rights, every time</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <Wallet>
            <ConnectWallet>
              <div className="flex items-center space-x-2 bg-white bg-opacity-20 backdrop-blur-sm px-3 py-2 rounded-lg border border-white border-opacity-30">
                <User className="h-4 w-4" />
                <Name className="text-sm font-medium" />
              </div>
            </ConnectWallet>
          </Wallet>
        </div>
      </div>
    </header>
  );
}
