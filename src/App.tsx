import React, { useState } from "react";
import { WalletProvider, useWallet } from "./contexts/WalletContext";
import WalletModal from "./components/WalletModal";
import "./App.css";

const AppContent: React.FC = () => {
    const { account, isConnected } = useWallet();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const formatAddress = (address: string) => {
        return `${address.slice(0, 6)}...${address.slice(-4)}`;
    };

    const handleWalletClick = () => {
        if (isConnected) {
            setIsModalOpen(true);
        } else {
            setIsModalOpen(true);
        }
    };

    return (
        <div className="App">
            <header className="App-header">
                <h1>Web3 Wallet Connection</h1>
                <p>Connect your MetaMask wallet to get started</p>

                <div className="wallet-section">
                    <button
                        className={`wallet-button ${isConnected ? 'connected' : 'disconnected'}`}
                        onClick={handleWalletClick}
                    >
                        {isConnected && account ? (
                            <>
                                <span className="wallet-icon">🦊</span>
                                <span className="wallet-address">{formatAddress(account)}</span>
                            </>
                        ) : (
                            <>
                                <span className="wallet-icon">🔗</span>
                                <span>Connect Wallet</span>
                            </>
                        )}
                    </button>

                    {isConnected && (
                        <div className="connection-status">
                            <span className="status-indicator connected"></span>
                            <span>Connected</span>
                        </div>
                    )}
                </div>

            </header>

            <WalletModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
};

const App: React.FC = () => (
    <WalletProvider>
        <AppContent />
    </WalletProvider>
);

export default App;
