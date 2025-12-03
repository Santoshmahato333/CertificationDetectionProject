# 🔑 API Keys & Services Registration Guide

This guide walks you through getting all the API keys and credentials needed for the Certificate Verification System.

---

## 📋 Overview

You'll need to register for these services (all have free tiers):

1. **Supabase** - Database (PostgreSQL)
2. **Infura** or **Alchemy** - Ethereum RPC Provider
3. **Etherscan** - Blockchain Explorer API (Optional)
4. **MetaMask** - Ethereum Wallet

**Total Time:** ~30-45 minutes  
**Cost:** FREE (all services have free tiers)

---

## 1️⃣ Supabase Registration

**What it's for:** Database to store certificate information for quick lookups

### Step-by-Step Registration

1. **Go to Supabase Website**
   - Visit: https://supabase.com
   - Click "Start your project" or "Sign In"

2. **Create Account**
   - Sign up with:
     - GitHub (recommended - fastest)
     - Email + Password
   - Verify your email if using email signup

3. **Create New Project**
   - Click "New Project" button
   - Fill in details:
     - **Name:** `certificate-verification` (or your choice)
     - **Database Password:** Create a strong password
       - ⚠️ **Save this password!** You'll need it later
       - Example: `MySecurePass123!@#`
     - **Region:** Select closest to your location
       - US East (Ohio) - `us-east-1`
       - Europe (Frankfurt) - `eu-central-1`
       - Asia Pacific (Singapore) - `ap-southeast-1`
     - **Pricing Plan:** Free (includes everything you need)
   - Click "Create new project"
   - ⏳ Wait ~2 minutes for project to initialize

4. **Get Your API Credentials**
   
   Once project is ready:
   
   a. **Get Project URL:**
   - Click "Settings" (gear icon) in sidebar
   - Click "API" section
   - Find "Project URL"
   - Copy the URL (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **Save as:** `VITE_SUPABASE_URL`
   
   b. **Get Anon Key:**
   - In same "API" section
   - Find "Project API keys"
   - Copy the `anon` `public` key
   - (This is a long string starting with `eyJ...`)
   - **Save as:** `VITE_SUPABASE_ANON_KEY`

5. **Set Up Database Tables**
   - Click "SQL Editor" in sidebar
   - Click "+ New query" button
   - Open the file: `database/setup.sql` from your project
   - Copy ALL the SQL content
   - Paste into Supabase SQL Editor
   - Click "Run" (or press Ctrl/Cmd + Enter)
   - ✅ You should see: "Success. No rows returned"

6. **Verify Tables Created**
   - Click "Table Editor" in sidebar
   - You should see two tables:
     - `certificates`
     - `issuers`

### What to Save

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 2️⃣ Infura Registration (Option A - Recommended)

**What it's for:** Connect to Ethereum blockchain (Sepolia testnet)

### Step-by-Step Registration

1. **Go to Infura Website**
   - Visit: https://infura.io
   - Click "Get started for free" or "Sign Up"

2. **Create Account**
   - Sign up with:
     - Email + Password
     - Or use Google/GitHub
   - Verify your email

3. **Create API Key**
   - After login, click "Create New Key" (or "Create New API Key")
   - Select: **"Web3 API"** (Ethereum)
   - **Name:** `Certificate Verification`
   - Click "Create"

4. **Get Your RPC URL**
   - Click on your newly created key
   - In the "Endpoints" section, find **Sepolia**
   - Copy the HTTPS endpoint
   - Should look like: `https://sepolia.infura.io/v3/YOUR_PROJECT_ID`
   - **Save as:** `VITE_SEPOLIA_RPC` and `SEPOLIA_RPC_URL`

### What to Save

```env
VITE_SEPOLIA_RPC=https://sepolia.infura.io/v3/YOUR_PROJECT_ID_HERE
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID_HERE
```

### Usage Limits (Free Tier)
- ✅ 100,000 requests/day
- ✅ More than enough for development and testing

---

## 2️⃣ Alchemy Registration (Option B - Alternative)

**What it's for:** Alternative to Infura for Ethereum connection

### Step-by-Step Registration

1. **Go to Alchemy Website**
   - Visit: https://alchemy.com
   - Click "Sign Up" or "Get started free"

2. **Create Account**
   - Sign up with:
     - Email
     - Or use Google/GitHub
   - Verify your email

3. **Create App**
   - Click "+ Create App" button
   - Fill in details:
     - **Chain:** Ethereum
     - **Network:** Sepolia (testnet)
     - **Name:** `Certificate Verification`
   - Click "Create app"

4. **Get Your RPC URL**
   - Click on your app name
   - Click "View Key" button
   - Copy the **HTTPS** URL
   - Should look like: `https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY`
   - **Save as:** `VITE_SEPOLIA_RPC` and `SEPOLIA_RPC_URL`

### What to Save

```env
VITE_SEPOLIA_RPC=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY_HERE
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY_HERE
```

### Usage Limits (Free Tier)
- ✅ 300M compute units/month
- ✅ Plenty for development

---

## 3️⃣ Etherscan Registration (Optional but Recommended)

**What it's for:** Verify smart contracts and use blockchain explorer API

### Step-by-Step Registration

1. **Go to Etherscan**
   - Visit: https://etherscan.io
   - Click "Sign In" (top right)
   - Click "Click to sign up"

2. **Create Account**
   - Enter:
     - Username
     - Email address
     - Password
   - Complete CAPTCHA
   - Click "Create an Account"
   - Check email and verify

3. **Create API Key**
   - After login, click your username (top right)
   - Click "API Keys" from dropdown
   - Click "+ Add" button to create new key
   - **App Name:** `Certificate Verification`
   - Click "Continue"
   - Copy the API key shown
   - **Save as:** `ETHERSCAN_API_KEY`

### What to Save

```env
ETHERSCAN_API_KEY=ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890
```

### Usage Limits (Free Tier)
- ✅ 5 calls/second
- ✅ 100,000 calls/day
- ✅ Perfect for contract verification

---

## 4️⃣ MetaMask Setup

**What it's for:** Ethereum wallet to sign transactions and deploy contracts

### Step-by-Step Installation

1. **Install MetaMask Extension**
   - Visit: https://metamask.io/download
   - Click "Install MetaMask for [Your Browser]"
   - Chrome: https://chrome.google.com/webstore (search MetaMask)
   - Firefox: https://addons.mozilla.org/firefox (search MetaMask)
   - Click "Add to Chrome/Firefox"
   - Click "Add Extension"

2. **Set Up Wallet**
   - Click MetaMask icon in browser
   - Click "Get Started"
   - Choose:
     - **"Create a new wallet"** (recommended for testing)
     - Or "Import wallet" if you have existing seed phrase
   
   For new wallet:
   - Click "I agree" to terms
   - Create a strong password
   - Click "Create new wallet"
   - **IMPORTANT:** Save your Secret Recovery Phrase
     - Write it down on paper
     - Store it safely
     - Never share it with anyone
     - You'll need it to recover your wallet

3. **Switch to Sepolia Testnet**
   - Click MetaMask icon
   - Click network dropdown (top, usually shows "Ethereum Mainnet")
   - Toggle "Show test networks" ON
   - Select "Sepolia test network"

4. **Get Test ETH**
   - Copy your wallet address (click on it to copy)
   - Visit: https://sepoliafaucet.com/
   - Paste your address
   - Click "Send Me ETH"
   - Wait ~1-2 minutes
   - Check MetaMask - you should have ~0.5 Sepolia ETH
   
   **Alternative Faucets (if first doesn't work):**
   - https://faucet.sepolia.dev/
   - https://www.alchemy.com/faucets/ethereum-sepolia
   - https://faucet.quicknode.com/ethereum/sepolia

5. **Export Private Key** (⚠️ TESTNET ONLY!)
   
   **Security Warning:**
   - Only do this for TESTNET wallets
   - Never use this wallet for real ETH
   - Never share your private key
   
   Steps:
   - Click MetaMask icon
   - Click three dots (⋮) → Account details
   - Click "Show private key"
   - Enter your MetaMask password
   - Click "Hold to reveal Private Key"
   - Copy the private key
   - **Save as:** `PRIVATE_KEY`

### What to Save

```env
PRIVATE_KEY=your_private_key_here_without_0x_prefix
```

---

## 📝 Complete .env File Template

After registering for all services, your `.env` file should look like this:

```env
# ==================================================
# SUPABASE DATABASE CONFIGURATION
# ==================================================
# Get from: https://supabase.com → Your Project → Settings → API
VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6...

# ==================================================
# ETHEREUM RPC CONFIGURATION
# ==================================================
# Get from: https://infura.io OR https://alchemy.com
VITE_SEPOLIA_RPC=https://sepolia.infura.io/v3/YOUR_PROJECT_ID
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID

# ==================================================
# SMART CONTRACT DEPLOYMENT
# ==================================================
# Get from: MetaMask → Account Details → Export Private Key
# ⚠️ WARNING: Use TESTNET wallet only! Never use real ETH wallet!
PRIVATE_KEY=your_private_key_here

# This will be filled AFTER you deploy the contract
VITE_CONTRACT_ADDRESS=

# ==================================================
# ETHERSCAN API (Optional)
# ==================================================
# Get from: https://etherscan.io → API Keys
ETHERSCAN_API_KEY=ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890
```

---

## ✅ Verification Checklist

Before proceeding, verify you have all of these:

- [ ] Supabase project created
- [ ] Supabase database tables set up
- [ ] `VITE_SUPABASE_URL` copied
- [ ] `VITE_SUPABASE_ANON_KEY` copied
- [ ] Infura or Alchemy account created
- [ ] `VITE_SEPOLIA_RPC` URL copied
- [ ] MetaMask installed
- [ ] MetaMask switched to Sepolia network
- [ ] Test ETH received (check MetaMask balance)
- [ ] `PRIVATE_KEY` exported (testnet wallet only!)
- [ ] Etherscan API key obtained (optional)
- [ ] All values pasted into `.env` file

---

## 🔒 Security Best Practices

### ✅ DO:
- Use a separate MetaMask account for testing
- Keep private keys in `.env` (which is in `.gitignore`)
- Use test networks (Sepolia) for development
- Verify `.env` is listed in `.gitignore`
- Create strong passwords for all services

### ❌ DON'T:
- Never commit `.env` to Git
- Never share your private key
- Never use mainnet wallet for testing
- Never store private keys in code
- Never share API keys publicly

---

## 📊 Service Comparison

| Service | Free Tier | Used For | Required? |
|---------|-----------|----------|-----------|
| **Supabase** | Unlimited projects, 500MB database | Certificate storage | ✅ Yes |
| **Infura** | 100k requests/day | Ethereum connection | ✅ Yes (or Alchemy) |
| **Alchemy** | 300M compute/month | Ethereum connection | ✅ Yes (or Infura) |
| **Etherscan** | 5 calls/sec | Contract verification | ⚠️ Recommended |
| **MetaMask** | Free | Wallet & transactions | ✅ Yes |

---

## 🆘 Troubleshooting

### Can't create Supabase project
- Wait a few minutes and try again
- Try a different region
- Check your email for verification

### Infura/Alchemy URL not working
- Make sure you copied the full URL including the API key
- Verify you selected "Sepolia" network
- Check if you have any rate limits

### Can't get test ETH from faucet
- Try a different faucet (listed above)
- Wait 24 hours between requests
- Some faucets require social media verification

### MetaMask not showing Sepolia
- Make sure "Show test networks" is enabled
- Update MetaMask to latest version
- Try clearing browser cache

---

## 🎯 What's Next?

After getting all API keys:

1. ✅ Paste them into your `.env` file
2. ✅ Save the `.env` file
3. ✅ Continue with `GETTING_STARTED.md` checklist
4. ✅ Deploy your smart contract
5. ✅ Start building!

---

## 📞 Support Links

- **Supabase Docs:** https://supabase.com/docs
- **Infura Docs:** https://docs.infura.io/
- **Alchemy Docs:** https://docs.alchemy.com/
- **MetaMask Support:** https://support.metamask.io/
- **Etherscan API Docs:** https://docs.etherscan.io/

---

**Total Time to Complete:** 30-45 minutes  
**Total Cost:** $0.00 (all free tiers)

**Good luck! 🚀**
