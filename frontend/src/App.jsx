import { ethers } from "ethers";
import CounterABI from "./CounterABI.json";
import { useState } from "react";

const CONTRACT_ADDRESS = "0xd562CBf97F90Eaad32a2cffB1EfEFB161DDC68bA";
function App() {
  const [account, setAccount] = useState("");
  const [count, setCount] = useState(0);

  const connectWallet = async () => {
    if (window.ethereum) {
      //BrowserProvider is an ether.js class that connect to a etharium node via's waller provider (MetaMask)
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      setAccount(address);
      fetchCount();
    }
  };

  const fetchCount = async (provider) => {
    if (!provider && window.ethereum) {
      provider = new ethers.BrowserProvider(window.ethereum);
    }
    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      CounterABI.abi,
      provider
    );
    const value = await contract.getCount();
    setCount(Number(value));
  };

  //increment
  const increment = async () => {
    console.log("incrementing");
    if (!window.ethereum) return;
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      CounterABI.abi,
      signer
    );
    const tx = await contract.inc();
    await tx.wait();
    fetchCount(provider);
    console.log("done incrementing");
  };

  // decrement
  const decrement = async () => {
    if (!window.ethereum) return;
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      CounterABI.abi,
      signer
    );
    const tx = await contract.dec();
    await tx.wait();
    fetchCount(provider);
  };

  return (
    <div>
      <h1>Counter DApp</h1>
      {account ? (
        <>
          <p>Connected: {account}</p>
          <p>Current Count: {count}</p>
          <button onClick={increment}>Increment</button>
          <button onClick={decrement}>Decrement</button>
        </>
      ) : (
        <button onClick={connectWallet}>Connect Wallet</button>
      )}
    </div>
  );
}

export default App;
