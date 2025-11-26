async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  const Green = await ethers.getContractFactory("GreenPledgeNFT");
  const green = await Green.deploy();
  await green.deployed();

  console.log("GreenPledgeNFT deployed to:", green.address);

  // Write the address to frontend file so React can read it
  const fs = require("fs");
  const path = require("path");
  const outPath = path.join(__dirname, "..", "src", "ethereum", "contract-address.json");

  if (!fs.existsSync(path.dirname(outPath))) {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
  }
  fs.writeFileSync(outPath, JSON.stringify({ address: green.address }, null, 2));
  console.log("Wrote contract address to:", outPath);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});