import { network } from "hardhat";
const { ethers } = await network.connect();

async function main() {
  // Get the contract factory for Counter
  const Counter = await ethers.getContractFactory("Counter");
  // Deploy the contract
  const counter = await Counter.deploy();
  // Wait for the deployment to be mined
  await counter.waitForDeployment();
  // Log the contract address
  console.log("Counter deployed to:", await counter.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

//contract deployed here
//0xd562CBf97F90Eaad32a2cffB1EfEFB161DDC68bA
