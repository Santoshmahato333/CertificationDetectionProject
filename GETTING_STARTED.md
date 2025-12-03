# ✅ Getting Started Checklist

Use this checklist to get your certificate verification system up and running.

---

## 📋 Phase 1: Initial Setup (15 minutes)

### Prerequisites
- [ ] Node.js v18+ installed (`node --version`)
- [ ] Git installed (optional)
- [ ] MetaMask browser extension installed
- [ ] Code editor (VS Code recommended)

### Project Setup
- [ ] Navigate to project directory
- [ ] Run `npm install`
- [ ] Copy `.env.example` to `.env`
- [ ] Open `.env` in editor

**Status:** ⏸️ Paused - Need to configure services

---

## 📋 Phase 2: Configure Services (30 minutes)

### A. Supabase Setup

**Create Account & Project:**
1. - [ ] Go to https://supabase.com
2. - [ ] Sign up / Log in
3. - [ ] Click "New Project"
4. - [ ] Fill in details:
   - Project name: "Certificate Verification"
   - Database password: (save this!)
   - Region: (closest to you)
5. - [ ] Wait for project to finish setting up (~2 min)

**Set Up Database:**
6. - [ ] Click "SQL Editor" in sidebar
7. - [ ] Click "New Query"
8. - [ ] Open `database/setup.sql` in your code editor
9. - [ ] Copy entire contents
10. - [ ] Paste into Supabase SQL Editor
11. - [ ] Click "Run" or press Ctrl+Enter
12. - [ ] Verify tables created (should see success message)

**Get Credentials:**
13. - [ ] Click "Settings" → "API"
14. - [ ] Copy "Project URL"
15. - [ ] Paste into `.env` as `VITE_SUPABASE_URL`
16. - [ ] Copy "anon public" key
17. - [ ] Paste into `.env` as `VITE_SUPABASE_ANON_KEY`

**Status:** ✅ Supabase configured

---

### B. Infura/Alchemy Setup (for RPC)

**Option 1: Infura**
1. - [ ] Go to https://infura.io
2. - [ ] Sign up / Log in
3. - [ ] Click "Create New Key"
4. - [ ] Select "Web3 API"
5. - [ ] Name: "Certificate Verification"
6. - [ ] Click "Create"
7. - [ ] Copy Sepolia endpoint URL
8. - [ ] Paste into `.env` as both:
   - `VITE_SEPOLIA_RPC`
   - `SEPOLIA_RPC_URL`

**Option 2: Alchemy**
1. - [ ] Go to https://alchemy.com
2. - [ ] Sign up / Log in
3. - [ ] Click "Create App"
4. - [ ] Chain: Ethereum
5. - [ ] Network: Sepolia
6. - [ ] Click "Create App"
7. - [ ] Click "View Key"
8. - [ ] Copy HTTPS URL
9. - [ ] Paste into `.env`

**Status:** ✅ RPC provider configured

---

### C. MetaMask Setup

**Get Test ETH:**
1. - [ ] Open MetaMask
2. - [ ] Switch to Sepolia Test Network
3. - [ ] Copy your wallet address
4. - [ ] Visit https://sepoliafaucet.com/
5. - [ ] Paste address and request ETH
6. - [ ] Wait for confirmation (~1-2 min)
7. - [ ] Verify ETH received in MetaMask

**Export Private Key (⚠️ TESTNET ONLY!):**
8. - [ ] Open MetaMask
9. - [ ] Click three dots → Account Details
10. - [ ] Click "Export Private Key"
11. - [ ] Enter password
12. - [ ] Copy private key
13. - [ ] Paste into `.env` as `PRIVATE_KEY`
14. - [ ] ⚠️ **NEVER share this or commit to Git!**

**Status:** ✅ MetaMask configured

---

### D. Etherscan API (Optional but Recommended)

1. - [ ] Go to https://etherscan.io/register
2. - [ ] Create account
3. - [ ] Verify email
4. - [ ] Click "API Keys" in menu
5. - [ ] Click "Add" to create new key
6. - [ ] Copy API key
7. - [ ] Paste into `.env` as `ETHERSCAN_API_KEY`

**Status:** ✅ All services configured!

---

## 📋 Phase 3: Deploy Smart Contract (10 minutes)

### Compile Contract
- [ ] Run `npm run compile`
- [ ] Check for "Compiled successfully" message
- [ ] Verify `artifacts/` folder created

### Deploy to Sepolia
- [ ] Run `npm run deploy`
- [ ] Wait for deployment (~30 seconds)
- [ ] Copy contract address from output
- [ ] Paste into `.env` as `VITE_CONTRACT_ADDRESS`

### Verify on Etherscan
- [ ] Copy contract address
- [ ] Visit `https://sepolia.etherscan.io/address/{address}`
- [ ] Verify contract appears on Etherscan
- [ ] Check "Contract" tab shows verified code (may take a few minutes)

### Copy Contract ABI
- [ ] Run in PowerShell:
  ```powershell
  Copy-Item artifacts/contracts/CertificateVerification.sol/CertificateVerification.json src/contracts/
  ```
- [ ] Verify file exists in `src/contracts/`

**Status:** ✅ Smart contract deployed!

---

## 📋 Phase 4: Test Application (15 minutes)

### Start Dev Server
- [ ] Run `npm run dev`
- [ ] Open browser to `http://localhost:3000`
- [ ] Verify page loads without errors
- [ ] Check browser console (F12) for errors

### Test Wallet Connection
- [ ] Click "Connect Wallet" button
- [ ] MetaMask popup appears
- [ ] Click "Next" → "Connect"
- [ ] Wallet address displays in header
- [ ] "Sepolia" network indicator shows

### Test Certificate Issuance
1. - [ ] Navigate to "Issue Certificate"
2. - [ ] Fill in form:
   - Student Name: "Test Student"
   - Course: "Blockchain 101"
   - Date: Today
3. - [ ] Click "Issue Certificate"
4. - [ ] MetaMask popup appears
5. - [ ] Check gas fee is reasonable (<0.01 ETH)
6. - [ ] Click "Confirm"
7. - [ ] Wait for transaction (~15-30 sec)
8. - [ ] Success message appears
9. - [ ] Certificate ID displayed
10. - [ ] QR code generated
11. - [ ] Transaction hash link works

### Test Certificate Verification
1. - [ ] Copy certificate ID from previous test
2. - [ ] Navigate to "Verify Certificate"
3. - [ ] Paste certificate ID
4. - [ ] Click "Verify"
5. - [ ] 3D animation appears
6. - [ ] Green checkmark shows
7. - [ ] Certificate details match
8. - [ ] Transaction link works

**Status:** ✅ Application working!

---

## 📋 Phase 5: Final Checks

### Code Quality
- [ ] No errors in browser console
- [ ] No warnings in terminal
- [ ] All pages load correctly
- [ ] Responsive on mobile (test with DevTools)

### Documentation Review
- [ ] Read `README.md`
- [ ] Bookmark `TROUBLESHOOTING.md`
- [ ] Review `TESTING.md` for comprehensive tests
- [ ] Check `DEPLOYMENT.md` for production deployment

### Security Check
- [ ] `.env` file in `.gitignore`
- [ ] Private key not committed to Git
- [ ] Using testnet (Sepolia) not mainnet
- [ ] Test wallet, not main wallet

**Status:** ✅ All checks passed!

---

## 🎉 Congratulations!

Your blockchain certificate verification system is ready to use!

### What's Next?

**For Development:**
- Issue more test certificates
- Test different scenarios
- Customize styling/branding
- Add additional features

**For Production:**
- Review `DEPLOYMENT.md`
- Test thoroughly on testnet
- Consider security audit
- Deploy to mainnet (⚠️ costs real ETH)

### Need Help?

- **Setup Issues:** See `SETUP_GUIDE.md`
- **Errors:** Check `TROUBLESHOOTING.md`
- **Testing:** Follow `TESTING.md`
- **Architecture:** Read `ARCHITECTURE.md`

---

## 📊 Quick Reference

### Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run preview         # Preview production build

# Blockchain
npm run compile         # Compile smart contracts
npm run deploy          # Deploy to Sepolia
npm run test           # Run Hardhat tests

# Utilities
npx hardhat console --network sepolia  # Hardhat console
npx hardhat verify --network sepolia CONTRACT_ADDRESS  # Verify on Etherscan
```

### Important Links

- **Project:** http://localhost:3000
- **Supabase Dashboard:** https://supabase.com/dashboard
- **Sepolia Etherscan:** https://sepolia.etherscan.io
- **Sepolia Faucet:** https://sepoliafaucet.com
- **MetaMask:** https://metamask.io

### Environment Variables

```env
VITE_SUPABASE_URL=         # From Supabase → Settings → API
VITE_SUPABASE_ANON_KEY=    # From Supabase → Settings → API
VITE_SEPOLIA_RPC=          # From Infura/Alchemy
VITE_CONTRACT_ADDRESS=     # From deployment output
SEPOLIA_RPC_URL=           # Same as VITE_SEPOLIA_RPC
PRIVATE_KEY=               # From MetaMask (⚠️ testnet only!)
ETHERSCAN_API_KEY=         # From Etherscan → API Keys
```

---

**Print this checklist and check off items as you complete them!** ✓
