import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("Counter", () => {
  it("Initial Count should be zero", async () => {
    const counter = await ethers.deployContract("Counter");
    expect(await counter.getCount()).to.equal(0n);
  });
  it("Should Increment by One", async () => {
    const counter = await ethers.deployContract("Counter");
    await counter.inc();
    expect(await counter.getCount()).to.equal(1n);
  });
  it("Should Decrement by One", async () => {
    const counter = await ethers.deployContract("Counter");
    await counter.inc();
    await counter.dec();
    expect(await counter.getCount()).to.equal(0n);
  });
});
