'use client';

import { type ReactNode } from 'react';
import { base } from 'wagmi/chains';
import { MiniKitProvider } from '@coinbase/onchainkit/minikit';
import { ThemeProvider } from './contexts/ThemeContext';

export function Providers(props: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <MiniKitProvider
        apiKey={process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY}
        chain={base}
        config={{
          appearance: {
            mode: 'auto',
            theme: 'pump-raise-theme',
            name: 'PumpRaise',
            logo: '/logo.png',
          },
        }}
      >
        {props.children}
      </MiniKitProvider>
    </ThemeProvider>
  );
}
