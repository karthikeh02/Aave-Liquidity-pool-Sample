# Aave Liquidity Pool Sample

Learn how to supply tokens to the Aave liquidity pool and earn interest in the form of passive income on your investment. We explore how to add and remove liquidity from both the UI and smart contract code. Topics covered include Aave liquidity market protocol, DeFi liquidity pools, aTokens (equity tokens), and more.

LINK address (sepolia):
0xf8Fb3713D459D7C1018BD0A49D19b4C44290EBE5

aLINK address (sepolia):
0x3FfAf50D4F4E96eB78f2407c090b72e86eCaed24

Deployed contract (sepolia):
0x4f6FAcb08b0119C0b5Bd6b5403c60750afa9127e

Deploy smart contract (sepolia):
npx hardhat run --network sepolia scripts/deployMarketInteractions.js

Remix imports:
import {IPool} from "https://github.com/aave/aave-v3-core/blob/master/contracts/interfaces/IPool.sol";
import {IPoolAddressesProvider} from "https://github.com/aave/aave-v3-core/blob/master/contracts/interfaces/IPoolAddressesProvider.sol";
import {IERC20} from "https://github.com/aave/aave-v3-core/blob/master/contracts/dependencies/openzeppelin/contracts/IERC20.sol";
