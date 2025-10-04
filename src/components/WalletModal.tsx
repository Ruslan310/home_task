import React from "react";
import { useWallet } from "../contexts/WalletContext";

interface WalletModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const WalletModal: React.FC<WalletModalProps> = ({ isOpen, onClose }) => {
    const { account, isConnected, isConnecting, error, connectWallet, disconnectWallet } = useWallet();

    if (!isOpen) return null;

    const formatAddress = (address: string) => {
        return `${address.slice(0, 6)}...${address.slice(-4)}`;
    };

    const handleConnect = async () => {
        await connectWallet();
    };

    const handleDisconnect = () => {
        disconnectWallet();
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Connect Wallet</h2>
                    <button className="close-button" onClick={onClose}>×</button>
                </div>

                <div className="modal-content">
                    {isConnected && account ? (
                        <div className="connected-state">
                            <div className="success-icon">✅</div>
                            <h3>Wallet Connected</h3>
                            <div className="wallet-info">
                                <p className="wallet-address">{formatAddress(account)}</p>
                                <p className="full-address" title={account}>{account}</p>
                            </div>
                            <div className="modal-actions">
                                <button className="btn-secondary" onClick={handleDisconnect}>
                                    Disconnect
                                </button>
                                <button className="btn-primary" onClick={onClose}>
                                    Close
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="connect-state">
                            <h3>Choose a wallet to connect</h3>
                            
                            {error && (
                                <div className="error-message">
                                    <p>{error}</p>
                                    {error.includes("not installed") && (
                                        <a 
                                            href="https://metamask.io/download/" 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="install-link"
                                        >
                                            Install MetaMask
                                        </a>
                                    )}
                                </div>
                            )}

                            <div className="wallet-options">
                                <button 
                                    className="wallet-option"
                                    onClick={handleConnect}
                                    disabled={isConnecting}
                                >
                                    <div className="wallet-icon">🦊</div>
                                    <div className="wallet-info">
                                        <div className="wallet-name">MetaMask</div>
                                        <div className="wallet-description">Connect using browser extension</div>
                                    </div>
                                    {isConnecting && <div className="loading-spinner"></div>}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WalletModal;
