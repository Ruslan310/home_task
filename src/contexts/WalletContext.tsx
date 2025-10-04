import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface WalletContextType {
    account: string | null;
    isConnected: boolean;
    isConnecting: boolean;
    error: string | null;
    connectWallet: () => Promise<void>;
    disconnectWallet: () => void;
    checkConnection: () => Promise<void>;
}

const WalletContext = createContext<WalletContextType>({
    account: null,
    isConnected: false,
    isConnecting: false,
    error: null,
    connectWallet: async () => {},
    disconnectWallet: () => {},
    checkConnection: async () => {},
});

export const WalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [account, setAccount] = useState<string | null>(null);
    const [isConnecting, setIsConnecting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const isConnected = !!account;

    const checkConnection = async () => {
        if (!window.ethereum) return;

        try {
            const accounts = await window.ethereum.request({ method: "eth_accounts" });
            if (accounts.length > 0) {
                setAccount(accounts[0]);
            }
        } catch (err) {
            console.error("Error checking connection:", err);
        }
    };

    const connectWallet = async () => {
        if (!window.ethereum) {
            setError("MetaMask is not installed. Please install MetaMask from https://metamask.io/download/");
            return;
        }

        setIsConnecting(true);
        setError(null);

        try {
            const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
            if (accounts.length > 0) {
                setAccount(accounts[0]);
            }
        } catch (err: any) {
            if (err.code === 4001) {
                setError("User rejected the connection request");
            } else if (err.code === -32002) {
                setError("Connection request already pending. Please check MetaMask.");
            } else {
                setError("Failed to connect wallet. Please try again.");
                console.error("Wallet connection error:", err);
            }
        } finally {
            setIsConnecting(false);
        }
    };

    const disconnectWallet = () => {
        setAccount(null);
        setError(null);
    };

    useEffect(() => {
        checkConnection();

        if (window.ethereum) {
            const handleAccountsChanged = (accounts: string[]) => {
                if (accounts.length === 0) {
                    setAccount(null);
                } else {
                    setAccount(accounts[0]);
                }
            };

            window.ethereum.on("accountsChanged", handleAccountsChanged);

            return () => {
                window.ethereum?.removeListener("accountsChanged", handleAccountsChanged);
            };
        }
    }, []);

    return (
        <WalletContext.Provider 
            value={{ 
                account, 
                isConnected, 
                isConnecting, 
                error, 
                connectWallet, 
                disconnectWallet, 
                checkConnection 
            }}
        >
            {children}
        </WalletContext.Provider>
    );
};

export const useWallet = () => useContext(WalletContext);
