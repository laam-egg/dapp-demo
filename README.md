# D-App Demo

- [D-App Demo](#d-app-demo)
  - [Setup](#setup)
  - [Compile](#compile)
  - [Run a Local EVM Node](#run-a-local-evm-node)
  - [Appendix: How this Project was Setup Initially](#appendix-how-this-project-was-setup-initially)

## Setup

```sh
cd $PROJECT_ROOT
npm i
```

## Compile

```sh
npx hardhat compile
```

## Run a Local EVM Node

```sh
npx hardhat node
```

This simulates a blockchain locally and gives you test accounts.
Keep it running, and open another shell for
subsequent commands.

## Write a Contract

Write the contract code (Solidity)
under `$PROJECT_ROOT/contracts`.

See [this one](./contracts/HelloWorld.sol)
or any file under that directory for
an example of how to do it.

## Deploy the Contract

Create a script under `$PROJECT_ROOT/scripts`,
akin to [this one](./scripts/deploy-helloworld.ts).

Then, run:

```sh
npx hardhat run scripts/YOUR_SCRIPT_FILE_NAME.ts --network localhost
```

Example output:

```
Compiling your Solidity contracts...

Nothing to compile

HelloWorld deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

## Write Contract Test

Write a test script under `$PROJECT_ROOT/test`,
akin to [this one](./test/HelloWorld.ts)
or [this one](./test/Counter.ts).

Then, run:

```sh
npx hardhat test
```

Example output:

```
Compiling your Solidity contracts...

Nothing to compile

Running Solidity tests

  contracts/Counter.t.sol:CounterTest
    ✔ test_InitialValue()
    ✔ test_IncByZero()
    ✔ testFuzz_Inc(uint8) (runs: 256)


  3 passing

Running Mocha tests


  Counter
    ✔ Should emit the Increment event when calling the inc() function
    ✔ The sum of the Increment events should match the current value (39ms)

  HelloWorld
    ✔ Should return the correct message


  3 passing (84ms)
```

Meanwhile, the contracts' execution will
manifest in the shell [where you ran the `EVM Node`](#run-a-local-evm-node).
Example output:


```
(...)

Account #18: 0x?????? (10000 ETH)
Private Key: 0x??????

Account #19: 0x?????? (10000 ETH)
Private Key: 0x??????

WARNING: Funds sent on live network to accounts with publicly known private keys WILL BE LOST.

eth_accounts
eth_blockNumber
eth_estimateGas
eth_getBlockByNumber
eth_feeHistory
eth_maxPriorityFeePerGas
eth_sendTransaction
  Contract deployment: HelloWorld
  Contract address:    0x?????
  Transaction:         0x?????
  From:                0x?????
  Value:               0 ETH
  Gas used:            197635 of 197635
  Block #1:            0x?????

eth_getTransactionByHash
eth_getTransactionReceipt

(...)
```

## Appendix: How this Project was Setup Initially

```sh
mkdir dapp-demo && cd dapp-demo
npm init -y
npm i -D hardhat
npx hardhat --init
```

Choose:
- Hardhat 3 Beta
- Path: `.`
- Type: `Mocha and Ethers.js`
- Turn into ESM.

[Hardhat-generated README](./README-Hardhat.md)
