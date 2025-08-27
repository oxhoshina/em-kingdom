import React, { createContext, useContext, ReactNode } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { PhantomWalletAdapter } from '@solana/wallet-adapter-phantom';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { clusterApiUrl } from '@solana/web3.js';

const network = WalletAdapterNetwork.Devnet;
const endpoint = clusterApiUrl(network);

const WalletContext = createContext(null);

export const WalletProviderComponent = ({ children }: { children: ReactNode }) => {
    const wallets = [new PhantomWalletAdapter()];

    return (
        <ConnectionProvider endpoint={endpoint}>
            <WalletProvider wallets={wallets} autoConnect>
                <WalletContext.Provider value={{}}>
                    {children}
                </WalletContext.Provider>
            </WalletProvider>
        </ConnectionProvider>
    );
};

export const useWallet = () => {
    return useContext(WalletContext);
};