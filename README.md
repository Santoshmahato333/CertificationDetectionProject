# Blockchain Certificate Verification System

A decentralized application for issuing and verifying educational certificates on the Ethereum blockchain. This system ensures tamper-proof, transparent, and instantly verifiable digital credentials.

## Overview

This project provides a complete blockchain-based certificate verification system that enables educational institutions to issue immutable digital certificates on the Ethereum blockchain. Students can share certificates via QR codes, and anyone can verify their authenticity instantly through blockchain verification.

## Features

- Immutable certificate records stored on Ethereum blockchain
- Instant verification through blockchain technology
- MetaMask wallet integration for Web3 connectivity
- Modern responsive UI built with React and Tailwind CSS
- 3D verification animations using Three.js
- Fast certificate lookups with Supabase PostgreSQL database
- QR code generation for easy certificate sharing
- Etherscan integration for transaction verification
- Role-based access control for authorized issuers only

## Technology Stack

**Frontend**
- React 18
- Vite
- Tailwind CSS
- Three.js
- React Router

**Blockchain**
- Solidity 0.8.20
- Hardhat
- Ethers.js
- Web3.js

**Database**
- Supabase (PostgreSQL)

**Network**
- Ethereum Sepolia Testnet

**Services**
- MetaMask
- Infura or Alchemy (RPC Provider)
- Etherscan API

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MetaMask browser extension
- Git

## Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd CertificationDetectionProject
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Add your credentials to the `.env` file:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Ethereum RPC Configuration
VITE_SEPOLIA_RPC=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY

# Smart Contract Address (fill after deployment)
VITE_CONTRACT_ADDRESS=

# Deployment Configuration
PRIVATE_KEY=your_metamask_private_key
ETHERSCAN_API_KEY=your_etherscan_api_key
```

**Important:** Never commit your `.env` file to version control. It is already listed in `.gitignore`.

### 4. Set Up Supabase Database

1. Create a new project at [supabase.com](https://supabase.com)
2. Navigate to the SQL Editor in your Supabase dashboard
3. Run the complete SQL script from `database/setup.sql`
4. Verify that the `certificates` and `issuers` tables have been created

### 5. Obtain Test ETH

Get Sepolia test ETH from one of these faucets:

- [Alchemy Sepolia Faucet](https://www.alchemy.com/faucets/ethereum-sepolia)
- [Infura Faucet](https://www.infura.io/faucet/sepolia)
- [QuickNode Faucet](https://faucet.quicknode.com/ethereum/sepolia)

### 6. Deploy Smart Contract

Compile and deploy the smart contract to Sepolia testnet:

```bash
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

After successful deployment, copy the contract address from the console output and add it to your `.env` file as `VITE_CONTRACT_ADDRESS`.

### 7. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
CertificationDetectionProject/
├── contracts/
│   └── CertificateVerification.sol    # Smart contract for certificate management
├── scripts/
│   └── deploy.js                       # Deployment script
├── database/
│   └── setup.sql                       # Database schema
├── src/
│   ├── components/
│   │   ├── Header.jsx                  # Navigation header
│   │   ├── Home.jsx                    # Landing page
│   │   ├── IssueCertificate.jsx       # Certificate issuance form
│   │   ├── VerifyCertificate.jsx      # Certificate verification interface
│   │   └── ThreeAnimation.jsx         # 3D verification animation
│   ├── utils/
│   │   ├── web3Config.js              # Web3 and contract configuration
│   │   └── supabaseClient.js          # Database operations
│   ├── App.jsx                         # Main application component
│   └── main.jsx                        # Application entry point
├── hardhat.config.cjs                  # Hardhat configuration
├── vite.config.js                      # Vite build configuration
├── tailwind.config.js                  # Tailwind CSS configuration
└── package.json                        # Project dependencies
```

## How It Works

### Certificate Issuance Process

1. Institution connects MetaMask wallet (must be authorized issuer)
2. Institution enters student name, course details, and issue date
3. System generates a unique certificate hash from the provided data
4. Certificate data is stored on the Ethereum blockchain via smart contract
5. Certificate details are saved to Supabase database for efficient queries
6. System generates a unique QR code containing the certificate ID

### Certificate Verification Process

1. User enters certificate ID or scans QR code
2. System queries Supabase database for certificate details
3. System retrieves certificate data from blockchain using the hash
4. On-chain and off-chain data are compared for consistency
5. Verification result is displayed with visual confirmation

## Available Commands

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run preview         # Preview production build

# Blockchain Operations
npm run compile         # Compile smart contracts
npm run deploy          # Deploy to Sepolia testnet
npm run test            # Run smart contract tests
```

## Usage Guide

### For Educational Institutions

1. Connect your MetaMask wallet to the Sepolia network
2. Navigate to the "Issue Certificate" page
3. Fill in the student information form
4. Click "Issue Certificate" and confirm the transaction in MetaMask
5. Save the generated certificate ID and share the QR code with the student

### For Certificate Verification

1. Navigate to the "Verify Certificate" page
2. Enter the certificate ID or scan the QR code
3. Click "Verify" to initiate blockchain verification
4. Review the verification results and blockchain transaction details

### For Students

- Receive your digital certificate with a unique identifier
- Share your certificate via QR code or certificate ID
- Anyone can verify your certificate authenticity at any time
- Certificate remains valid independent of institution availability

## Security Considerations

- Private keys are stored only in `.env` file and never hardcoded
- Only authorized issuer addresses can create certificates
- All certificate data is cryptographically hashed
- Blockchain provides immutable and tamper-proof storage
- Supabase implements row-level security policies
- All data verification compares on-chain and off-chain sources

## Contributing

Contributions are welcome. Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Resources

- [Hardhat Documentation](https://hardhat.org/docs)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [React Documentation](https://react.dev/)
- [Supabase Documentation](https://supabase.com/docs)
- [MetaMask Documentation](https://docs.metamask.io/)
- [Web3.js Documentation](https://web3js.readthedocs.io/)
- [Ethers.js Documentation](https://docs.ethers.org/)


