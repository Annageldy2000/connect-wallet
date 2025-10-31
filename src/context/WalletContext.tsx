import React, { createContext, useState, useContext } from "react";

type WalletContextType = {
  address: string | null;
  connectWallet: () => Promise<void>;
};

const WalletContext = createContext<WalletContextType>({
  address: null,
  connectWallet: async () => {},
});

export const WalletProvider = ({ children }: { children: React.ReactNode }) => {
  const [address, setAddress] = useState<string | null>(null);

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask: https://metamask.io/download.html");
      return;
    }

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setAddress(accounts[0]);
    } catch (error: any) {
      if (error.code === 4001) {
        alert("Connection rejected by user");
      } else {
        console.error(error);
      }
    }
  };

  return (
    <WalletContext.Provider value={{ address, connectWallet }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => useContext(WalletContext);
