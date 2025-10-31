import ConnectWalletButton from "./components/ConnectWalletButton";

const App = () => {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <ConnectWalletButton />
    </div>
  );
};

export default App;
