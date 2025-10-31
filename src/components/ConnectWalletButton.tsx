import { useState } from "react";
import { useWallet } from "../context/WalletContext";
import { shortAddress } from "../utils/shortAddress";
import WalletModal from "./WalletModal";

const ConnectWalletButton = () => {
  const { address } = useWallet();
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <>
      <button
        style={{
          padding: "10px 16px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          cursor: "pointer",
        }}
        onClick={() => setModalOpen(true)}
      >
        {address ? shortAddress(address) : "Connect Wallet"}
      </button>

      {isModalOpen && <WalletModal onClose={() => setModalOpen(false)} />}
    </>
  );
};

export default ConnectWalletButton;
