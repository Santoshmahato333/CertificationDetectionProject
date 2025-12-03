# 🎓 Blockchain Certificate Verification System - Setup Guide

This guide will walk you through setting up and deploying the complete blockchain certificate verification system.

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js (v18 or higher)
- MetaMask browser extension
- A code editor (VS Code recommended)
- Git (optional)

## 🚀 Quick Start

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` and fill in your credentials:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# Sepolia Network Configuration
VITE_SEPOLIA_RPC=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
VITE_CONTRACT_ADDRESS=will-be-filled-after-deployment

# Hardhat Configuration (for deployment)
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
PRIVATE_KEY=your-metamask-private-key-here
ETHERSCAN_API_KEY=your-etherscan-api-key-here
```

### Step 3: Set Up Supabase Database

1. Go to [Supabase](https://supabase.com) and create a new project
2. In the SQL Editor, run the following SQL:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create issuers table
CREATE TABLE issuers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    institution_name TEXT NOT NULL,
    wallet_address TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create certificates table
CREATE TABLE certificates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    certificate_hash TEXT UNIQUE NOT NULL,
    certificate_id TEXT UNIQUE NOT NULL,
    student_name TEXT NOT NULL,
    course TEXT NOT NULL,
    date_issued DATE NOT NULL,
    issuer_address TEXT NOT NULL,
    transaction_hash TEXT,
    is_revoked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    issuer_id UUID REFERENCES issuers(id)
);

-- Create indexes for faster queries
CREATE INDEX idx_certificate_id ON certificates(certificate_id);
CREATE INDEX idx_certificate_hash ON certificates(certificate_hash);
CREATE INDEX idx_issuer_address ON certificates(issuer_address);
```

3. Copy your Supabase URL and anon key to `.env`

### Step 4: Get Sepolia Testnet ETH

1. Install MetaMask if you haven't already
2. Switch to Sepolia Testnet
3. Get free Sepolia ETH from a faucet:
   - [Sepolia Faucet](https://sepoliafaucet.com/)
   - [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)

### Step 5: Get Infura API Key

1. Go to [Infura](https://infura.io)
2. Create a new project
3. Copy the Sepolia endpoint URL
4. Add it to your `.env` file

### Step 6: Export MetaMask Private Key

⚠️ **SECURITY WARNING**: Never share your private key or commit it to version control!

1. Open MetaMask
2. Click on the three dots → Account Details → Export Private Key
3. Enter your password
4. Copy the private key and add it to `.env`

### Step 7: Compile Smart Contracts

```bash
npm run compile
```

This will create the `artifacts/` directory with compiled contracts.

### Step 8: Deploy Smart Contract to Sepolia

```bash
npm run deploy
```

After successful deployment, you'll see:
```
✅ Contract deployed successfully!
Contract address: 0x...
```

**IMPORTANT**: Copy this contract address to your `.env` file as `VITE_CONTRACT_ADDRESS`

### Step 9: Copy Contract ABI

After compilation, copy the ABI:

```bash
# Windows PowerShell
Copy-Item artifacts/contracts/CertificateVerification.sol/CertificateVerification.json src/contracts/

# Or manually copy the file
```

### Step 10: Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

## 🎯 Usage

### Issuing a Certificate

1. Click "Connect Wallet" and connect your MetaMask
2. Navigate to "Issue Certificate"
3. Fill in:
   - Student Name
   - Course Name
   - Date Issued
4. Click "Issue Certificate"
5. Confirm the transaction in MetaMask
6. Wait for blockchain confirmation
7. Save the Certificate ID and share the QR code with the student

### Verifying a Certificate

1. Navigate to "Verify Certificate"
2. Enter the Certificate ID (or scan QR code)
3. Click "Verify"
4. View the verification result with 3D animation

## 🔧 Troubleshooting

### "Please install MetaMask"
- Install the MetaMask browser extension
- Reload the page

### "Please switch to Sepolia testnet"
- Open MetaMask
- Click the network dropdown
- Select "Sepolia Test Network"
- If not available, add it manually with chainId: 11155111

### "Insufficient funds"
- Get free Sepolia ETH from a faucet
- Wait a few minutes for the transaction to confirm

### "Contract not deployed"
- Make sure you ran `npm run deploy`
- Check that `VITE_CONTRACT_ADDRESS` is set in `.env`
- Restart the dev server after updating `.env`

### "Supabase error"
- Check your Supabase URL and anon key in `.env`
- Verify the database tables were created correctly
- Check Supabase dashboard for error logs

## 📁 Project Structure

```
├── contracts/                  # Solidity smart contracts
│   └── CertificateVerification.sol
├── scripts/                    # Deployment scripts
│   └── deploy.js
├── src/
│   ├── components/            # React components
│   │   ├── Header.jsx
│   │   ├── Home.jsx
│   │   ├── IssueCertificate.jsx
│   │   ├── VerifyCertificate.jsx
│   │   └── ThreeAnimation.jsx
│   ├── utils/                 # Utility functions
│   │   ├── web3Config.js
│   │   └── supabaseClient.js
│   ├── contracts/             # Contract ABIs
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── hardhat.config.cjs         # Hardhat configuration
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
└── package.json              # Dependencies
```

## 🔐 Security Best Practices

1. **Never commit `.env` file** - It contains sensitive keys
2. **Use a test wallet** - Don't use your main wallet for development
3. **Keep private keys secure** - Never share them
4. **Verify transactions** - Always check Etherscan before confirming
5. **Test thoroughly** - Test on testnet before mainnet deployment

## 🚢 Deployment to Production

### Frontend Deployment (Vercel/Netlify)

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist/` folder to your hosting provider

3. Set environment variables in your hosting dashboard

### Smart Contract Deployment to Mainnet

⚠️ **WARNING**: Deploying to mainnet costs real ETH!

1. Update `hardhat.config.cjs` with mainnet configuration
2. Get mainnet ETH
3. Run deployment:
```bash
npx hardhat run scripts/deploy.js --network mainnet
```

## 📚 Additional Resources

- [Hardhat Documentation](https://hardhat.org/docs)
- [Web3.js Documentation](https://web3js.readthedocs.io/)
- [Supabase Documentation](https://supabase.com/docs)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [Etherscan Sepolia](https://sepolia.etherscan.io/)

## 🤝 Support

If you encounter any issues:

1. Check the troubleshooting section
2. Review the console for error messages
3. Check MetaMask for transaction failures
4. Verify all environment variables are set correctly

## 📝 License

MIT License - See LICENSE file for details

---

**Happy Certifying! 🎓⛓️**
