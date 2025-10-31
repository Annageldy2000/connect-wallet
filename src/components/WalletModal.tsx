import { useWallet } from "../context/WalletContext";

type Props = { onClose: () => void };

const WalletModal = ({ onClose }: Props) => {
  const { address, connectWallet } = useWallet();

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "20px",
          minWidth: "300px",
          textAlign: "center",
        }}
      >
        <h3>Connect Wallet</h3>
        {!address ? (
          <button
            onClick={connectWallet}
            style={{
              marginTop: "12px",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              marginRight: "8px",
            }}
          >
            MetaMask
          </button>
        ) : (
          <p style={{ marginTop: "12px" }}>Connected: {address}</p>
        )}

        <button
            style={{
              marginTop: "12px",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default WalletModal;
