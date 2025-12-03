import hre from "hardhat";

async function main() {
  console.log("Deploying CertificateVerification contract to Sepolia...");
  
  // Get the contract factory
  const CertificateVerification = await hre.ethers.getContractFactory("CertificateVerification");
  
  // Deploy the contract
  console.log("Deployment in progress...");
  const contract = await CertificateVerification.deploy();
  
  // Wait for deployment to finish
  await contract.waitForDeployment();
  
  const contractAddress = await contract.getAddress();
  
  console.log("\n✅ Contract deployed successfully!");
  console.log("Contract address:", contractAddress);
  console.log("\n📝 Next steps:");
  console.log("1. Save this address to your .env file as VITE_CONTRACT_ADDRESS");
  console.log("2. Verify the contract on Etherscan (optional):");
  console.log(`   npx hardhat verify --network sepolia ${contractAddress}`);
  console.log("\n🔗 View on Sepolia Etherscan:");
  console.log(`   https://sepolia.etherscan.io/address/${contractAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:");
    console.error(error);
    process.exit(1);
  });
