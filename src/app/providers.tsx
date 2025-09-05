'use client';

import React from 'react';
import { PrivyProvider } from '@privy-io/react-auth';
import { OnchainKitProvider } from '@coinbase/onchainkit';
import { base } from 'viem/chains';

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;
  const alchemyApiKey = process.env.NEXT_PUBLIC_ALCHEMY_API_KEY;

  if (!privyAppId) {
    console.warn('NEXT_PUBLIC_PRIVY_APP_ID is not set');
  }

  return (
    <PrivyProvider
      appId={privyAppId || 'placeholder-app-id'}
      config={{
        // Customize Privy's appearance and behavior
        appearance: {
          theme: 'light',
          accentColor: 'hsl(140 60% 50%)', // RightsGuard accent color
          logo: '/logo.png',
        },
        // Configure login methods
        loginMethods: ['email', 'wallet', 'google', 'apple'],
        // Configure wallet connection
        embeddedWallets: {
          createOnLogin: 'users-without-wallets',
          requireUserPasswordOnCreate: false,
        },
        // Configure legal links
        legal: {
          termsAndConditionsUrl: '/terms',
          privacyPolicyUrl: '/privacy',
        },
        // Customize UI text
        customAuth: {
          enabled: true,
        },
      }}
    >
      <OnchainKitProvider
        apiKey={alchemyApiKey}
        chain={base}
        config={{
          appearance: {
            mode: 'auto',
            theme: 'base',
          },
        }}
      >
        {children}
      </OnchainKitProvider>
    </PrivyProvider>
  );
}

