# 🎓 Blockchain Certificate Verification System

> A complete decentralized application for issuing and verifying educational certificates on the Ethereum blockchain. Tamper-proof, transparent, and instantly verifiable.

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Solidity](https://img.shields.io/badge/Solidity-0.8.20-blue.svg)](https://soliditylang.org/)
[![React](https://img.shields.io/badge/React-18.2-blue.svg)](https://reactjs.org/)
[![Ethereum](https://img.shields.io/badge/Ethereum-Sepolia-purple.svg)](https://sepolia.etherscan.io/)

---

## 📖 Overview

This is a complete blockchain-based certificate verification system that allows educational institutions to issue tamper-proof digital certificates on the Ethereum blockchain. Students can share certificates via QR codes, and anyone can verify their authenticity instantly.

### ✨ Key Features

- 🔐 **Immutable Records** - Certificates stored on Ethereum blockchain, impossible to forge or alter
- ✅ **Instant Verification** - Verify any certificate in seconds using blockchain technology
- 🌐 **Web3 Integration** - Seamless MetaMask wallet connection
- 🎨 **Modern UI** - Beautiful, responsive design built with React and Tailwind CSS
- 🎭 **3D Animations** - Stunning verification animations powered by Three.js
- 📊 **Database Layer** - Fast certificate lookups with Supabase (PostgreSQL)
- 📱 **QR Code Generation** - Easy certificate sharing and scanning
- 🔍 **Blockchain Explorer** - Direct integration with Etherscan for transaction verification
- 🔒 **Access Control** - Only authorized issuers can create certificates

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | React 18, Vite, Tailwind CSS, Three.js, React Router |
| **Blockchain** | Solidity 0.8.20, Hardhat, Ethers.js, Web3.js |
| **Database** | Supabase (PostgreSQL) |
| **Network** | Ethereum Sepolia Testnet |
| **Wallet** | MetaMask |
| **APIs** | Infura/Alchemy (RPC), Etherscan |

---

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MetaMask** browser extension
- **Git**

---

## 🚀 Quick Start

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

Fill in your credentials (see [API_REGISTRATION_GUIDE.md](API_REGISTRATION_GUIDE.md) for detailed instructions):

```env
# Supabase
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Ethereum RPC
VITE_SEPOLIA_RPC=https://sepolia.infura.io/v3/YOUR_KEY
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY

# Contract (will be filled after deployment)
VITE_CONTRACT_ADDRESS=

# Deployment
PRIVATE_KEY=your_metamask_private_key
ETHERSCAN_API_KEY=your_etherscan_api_key
```

### 4. Set Up Supabase Database

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Run the SQL script from `database/setup.sql` in your Supabase SQL editor
3. Verify that `certificates` and `issuers` tables are created

### 5. Get Test ETH

Get Sepolia test ETH from a faucet:
- [Alchemy Sepolia Faucet](https://www.alchemy.com/faucets/ethereum-sepolia)
- [Infura Faucet](https://www.infura.io/faucet/sepolia)
- [QuickNode Faucet](https://faucet.quicknode.com/ethereum/sepolia)

### 6. Deploy Smart Contract

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

Copy the deployed contract address and paste it into your `.env` file as `VITE_CONTRACT_ADDRESS`.

### 7. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` 🎉

---

## 📚 Documentation

Comprehensive guides are available:

| Document | Description |
|----------|-------------|
| [API_REGISTRATION_GUIDE.md](API_REGISTRATION_GUIDE.md) | Step-by-step guide to get all API keys |
| [GETTING_STARTED.md](GETTING_STARTED.md) | Complete setup walkthrough |
| [ARCHITECTURE.md](ARCHITECTURE.md) | System architecture and design patterns |
| [TESTING.md](TESTING.md) | Testing guide and best practices |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Production deployment checklist |
| [TROUBLESHOOTING.md](TROUBLESHOOTING.md) | Common issues and solutions |
| [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) | Complete project overview |

---

## 📂 Project Structure

```
CertificationDetectionProject/
├── contracts/                    # Solidity smart contracts
│   └── CertificateVerification.sol
├── scripts/                      # Deployment scripts
│   └── deploy.js
├── database/                     # Database schema
│   └── setup.sql
├── src/
│   ├── components/              # React components
│   │   ├── Header.jsx
│   │   ├── Home.jsx
│   │   ├── IssueCertificate.jsx
│   │   ├── VerifyCertificate.jsx
│   │   └── ThreeAnimation.jsx
│   ├── utils/                   # Utility functions
│   │   ├── web3Config.js       # Web3 & contract setup
│   │   └── supabaseClient.js   # Database operations
│   ├── App.jsx                  # Main app component
│   └── main.jsx                 # Entry point
├── hardhat.config.cjs           # Hardhat configuration
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS config
└── package.json                # Dependencies
```

---

## 🎯 How It Works

### Issuing a Certificate

1. **Connect Wallet** - Institution connects MetaMask (must be authorized issuer)
2. **Fill Form** - Enter student name, course, and date
3. **Generate Hash** - System creates unique certificate hash
4. **Blockchain Transaction** - Certificate stored on Ethereum
5. **Database Save** - Certificate details saved to Supabase for fast lookup
6. **QR Code** - Unique QR code generated for easy sharing

### Verifying a Certificate

1. **Enter ID** - User enters certificate ID or scans QR code
2. **Database Lookup** - Quick search in Supabase
3. **Blockchain Verification** - Hash verified on Ethereum
4. **Comparison** - On-chain and off-chain data compared
5. **Result** - Verification status displayed with 3D animation

---

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start development server

# Building
npm run build           # Build for production
npm run preview         # Preview production build

# Blockchain
npm run compile         # Compile smart contracts
npm run deploy          # Deploy to Sepolia testnet
npm run test            # Run contract tests

# Code Quality
npm run lint            # Run ESLint
```

---

## 🌐 Usage Examples

### For Institutions (Issuers)

1. Connect MetaMask wallet (Sepolia network)
2. Navigate to "Issue Certificate"
3. Fill in student details
4. Click "Issue Certificate" and confirm transaction
5. Share the certificate ID and QR code with the student

### For Verifiers

1. Navigate to "Verify Certificate"
2. Enter certificate ID (or scan QR code)
3. Click "Verify"
4. View verification results with blockchain proof

### For Students

- Receive digital certificate with unique ID
- Share via QR code or certificate ID
- Anyone can verify authenticity anytime
- No dependency on institution's website

---

## 🔐 Security Features

- ✅ **Private Key Protection** - Never hardcoded, stored only in `.env`
- ✅ **Access Control** - Only authorized issuers can create certificates
- ✅ **Tamper-Proof** - Blockchain ensures data integrity
- ✅ **RLS Policies** - Row-level security in Supabase
- ✅ **Hash Verification** - All data verified against blockchain

---

## 🌍 Deployment to Production

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete production deployment guide including:

- Mainnet deployment checklist
- Security hardening
- Performance optimization
- Monitoring setup

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with modern Web3 technologies
- Powered by Ethereum blockchain
- UI inspired by modern design principles
- Thanks to the open-source community

---

## 📞 Support & Resources

**Need Help?**
- 📖 Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- 📚 Read [GETTING_STARTED.md](GETTING_STARTED.md)
- 🔑 See [API_REGISTRATION_GUIDE.md](API_REGISTRATION_GUIDE.md)

**Useful Links:**
- [Hardhat Documentation](https://hardhat.org/docs)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [React Documentation](https://react.dev/)
- [Supabase Documentation](https://supabase.com/docs)
- [MetaMask Documentation](https://docs.metamask.io/)

---

<div align="center">

**⭐ Star this repo if you find it useful!**

Made with ❤️ for blockchain education

</div>


