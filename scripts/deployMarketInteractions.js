const hre = require("hardhat");

async function main() {
  console.log("deploying...");
  const MarketInteractions = await hre.ethers.getContractFactory(
    "MarketInteractions"
  );
  const marketInteractions = await MarketInteractions.deploy(
    "0x012bAC54348C0E635dCAc9D5FB99f06F24136C9A"
  );

  await marketInteractions.deployed();

  console.log(
    "MarketInteractions loan contract deployed: ",
    marketInteractions.address
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});



// deployed at 0x4f6FAcb08b0119C0b5Bd6b5403c60750afa9127e

// LINK sepolia - 0xf8Fb3713D459D7C1018BD0A49D19b4C44290EBE5

// alink sepolia - 0x3FfAf50D4F4E96eB78f2407c090b72e86eCaed24