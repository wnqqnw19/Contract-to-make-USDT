# # SimpleToken (USDT)

This is a simple ERC20 token contract implementing a custom USDT-like token with 6 decimal places. The contract allows for minting new tokens.

## Features
- **ERC20 Standard**: Implements the ERC20 token standard using OpenZeppelin.
- **Custom Decimals**: Uses 6 decimal places like USDT.
- **Initial Supply**: Mints 1000 USDT (1000000 units considering 6 decimals) to the deployer.
- **Minting Function**: Allows anyone to mint new tokens.

## Requirements
- Solidity `^0.8.0`
- OpenZeppelin Contracts
- Hardhat or Remix for deployment

Deployed Contract Address: 0x88d16190b344f2D420e4F6c22F4Fe1861D830AB7

Contract SimpleToken (USDT) block explorer https://sepolia.arbiscan.io/address/0x88d16190b344f2D420e4F6c22F4Fe1861D830AB7#code

## Installation
Clone the repository and install dependencies:

```sh
git clone <repo-url>
npm install
```

## Deployment
Compile and deploy using Hardhat:

```sh
npx hardhat compile
npx hardhat run scripts/deploy.js --network <network>

npx hardhat ignition deploy .\ignition\modules\TestToken.js --network arb_sepolia
```

## Verification
Compile and deploy using Hardhat:

```sh
npx hardhat verify --network arb_sepolia 0x88d16190b344f2D420e4F6c22F4Fe1861D830AB7
```

## Usage
### Minting Tokens
Use the `mint` function to generate new tokens:

```solidity
mint(address recipient, uint256 amount);
```
Example using JavaScript (ethers.js):

```js
await token.mint("0xRecipientAddress", ethers.utils.parseUnits("100", 6));
```

## License
MIT
