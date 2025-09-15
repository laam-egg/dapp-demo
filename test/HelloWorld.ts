import { expect } from "chai";

import { network } from "hardhat";

const { ethers } = await network.connect();

describe("HelloWorld", function () {
  it("Should return the correct message", async function () {
    const HelloWorld = await ethers.getContractFactory("HelloWorld");
    const hello = await HelloWorld.deploy();
    await hello.waitForDeployment();
    
    expect(await hello.message()).to.equal("Hello, Blockchain!");
  });
});
