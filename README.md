# Sample Hardhat Project

This project demonstrates a basic Hardhat use case. It comes with a sample contract, a test for that contract, and a Hardhat Ignition module that deploys that contract.

Deployed Contract Address: 0x88d16190b344f2D420e4F6c22F4Fe1861D830AB7

Successfully verified contract SimpleToken on the block explorer.

https://sepolia.arbiscan.io/address/0x88d16190b344f2D420e4F6c22F4Fe1861D830AB7#code

Try running some of the following tasks:

```shell
npx hardhat help
npx hardhat test
REPORT_GAS=true npx hardhat test
npx hardhat node
npx hardhat ignition deploy ./ignition/modules/Lock.js
```

To deploy this contract
```shell
npx hardhat ignition deploy .\ignition\modules\TestToken.js --network arb_sepolia
```

To verify this contract
```shell
npx hardhat verify --network arb_sepolia 0x88d16190b344f2D420e4F6c22F4Fe1861D830AB7
```
