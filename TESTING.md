# 🧪 Testing Guide

This guide covers how to test the Blockchain Certificate Verification System.

## Manual Testing Checklist

### ✅ Pre-Flight Checks

- [ ] Dependencies installed (`npm install`)
- [ ] Environment variables configured (`.env`)
- [ ] Supabase database tables created
- [ ] Smart contract compiled (`npm run compile`)
- [ ] Smart contract deployed to Sepolia (`npm run deploy`)
- [ ] Contract address added to `.env`
- [ ] Contract ABI copied to `src/contracts/`
- [ ] MetaMask installed and configured
- [ ] Sepolia testnet ETH available in wallet

### ✅ Frontend Tests

#### 1. Application Launch
```bash
npm run dev
```

- [ ] Application starts without errors
- [ ] Page loads at `http://localhost:3000`
- [ ] No console errors
- [ ] Tailwind CSS styles are applied

#### 2. Header Component
- [ ] Header displays correctly
- [ ] "CertChain" logo visible
- [ ] Navigation links work (Home, Issue, Verify)
- [ ] "Sepolia" network indicator shows
- [ ] "Connect Wallet" button visible when disconnected

#### 3. Wallet Connection
- [ ] Click "Connect Wallet"
- [ ] MetaMask popup appears
- [ ] Can select account
- [ ] After connection, wallet address displays (truncated)
- [ ] Green dot indicator shows connected status
- [ ] If on wrong network, prompted to switch to Sepolia

#### 4. Home Page
- [ ] Hero section displays
- [ ] Feature cards visible (Secure, Instant, Decentralized)
- [ ] "Issue Certificate" and "Verify Certificate" CTAs work
- [ ] "How It Works" section displays
- [ ] "Built With" tech stack shows
- [ ] Footer displays

### ✅ Issue Certificate Flow

#### 1. Navigation
- [ ] Click "Issue Certificate" in header
- [ ] OR click "Issue Certificate" card on home page
- [ ] Issue certificate page loads

#### 2. Form Validation
- [ ] All fields are required
- [ ] Cannot submit empty form
- [ ] Date picker works
- [ ] Default date is today

#### 3. Certificate Issuance (Happy Path)
- [ ] Fill in student name: "John Doe"
- [ ] Fill in course: "Blockchain Development"
- [ ] Select date: Today's date
- [ ] Click "Issue Certificate"
- [ ] MetaMask popup appears
- [ ] Gas fee is reasonable (< 0.01 ETH on Sepolia)
- [ ] Click "Confirm" in MetaMask
- [ ] Button shows "Issuing Certificate..." with spinner
- [ ] Wait for transaction confirmation
- [ ] Success message appears with green checkmark
- [ ] Certificate ID is displayed (format: CERT-timestamp-randomstring)
- [ ] Transaction hash is displayed and clickable
- [ ] Clicking transaction hash opens Etherscan in new tab
- [ ] Verification link is displayed
- [ ] QR code is generated and visible
- [ ] "Issue Another Certificate" button appears

#### 4. Issue Another Certificate
- [ ] Click "Issue Another Certificate"
- [ ] Form resets to empty state
- [ ] Success message disappears
- [ ] Can issue another certificate

#### 5. Error Handling
- [ ] Disconnect wallet
- [ ] Try to issue certificate
- [ ] Error message: "Please connect your MetaMask wallet first"
- [ ] Connect wallet
- [ ] Try to issue certificate
- [ ] Reject transaction in MetaMask
- [ ] Error message appears
- [ ] Form remains filled (data not lost)

### ✅ Verify Certificate Flow

#### 1. Navigation
- [ ] Click "Verify Certificate" in header
- [ ] OR click "Verify Certificate" card on home page
- [ ] Verify certificate page loads

#### 2. Verification (Happy Path)
- [ ] Copy certificate ID from previous test
- [ ] Paste into "Certificate ID" field
- [ ] Click "Verify"
- [ ] Button shows "Verifying..." with spinner
- [ ] Wait for verification
- [ ] Success animation appears (Three.js 3D animation)
- [ ] Green checkmark and "Certificate Verified!" message
- [ ] Certificate details display:
  - [ ] Student name matches
  - [ ] Course name matches
  - [ ] Date issued matches
  - [ ] Certificate ID matches
  - [ ] Issuer address matches
  - [ ] Transaction hash is clickable
  - [ ] Blockchain timestamp is displayed
- [ ] "Verify Another Certificate" button appears

#### 3. Verification via URL
- [ ] Copy verification link from issue step
- [ ] Open in new browser tab
- [ ] Certificate automatically verifies
- [ ] All details display correctly

#### 4. Invalid Certificate ID
- [ ] Enter random/invalid certificate ID: "INVALID-12345"
- [ ] Click "Verify"
- [ ] Yellow warning message: "Certificate Not Found"
- [ ] No certificate details shown

#### 5. Error Handling
- [ ] Leave certificate ID field empty
- [ ] Click "Verify"
- [ ] Error message: "Please enter a certificate ID"

### ✅ Three.js Animation

- [ ] 3D certificate model renders
- [ ] Certificate rotates smoothly
- [ ] Particles are visible
- [ ] Animation is smooth (no lag)
- [ ] Colors match theme (blue/purple)
- [ ] Responsive on window resize

### ✅ Responsive Design

#### Desktop (1920x1080)
- [ ] All components display correctly
- [ ] No horizontal scroll
- [ ] Navigation menu horizontal
- [ ] Grid layouts use 3 columns
- [ ] Images and text properly sized

#### Tablet (768x1024)
- [ ] Layout adjusts correctly
- [ ] Grid layouts use 2 columns
- [ ] All features accessible
- [ ] No overlapping elements

#### Mobile (375x667)
- [ ] Mobile navigation appears
- [ ] Grid layouts stack (1 column)
- [ ] Forms are usable
- [ ] Buttons are touch-friendly
- [ ] Wallet address truncates properly
- [ ] QR code is visible and sized correctly

### ✅ Browser Compatibility

Test in multiple browsers:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if on Mac)
- [ ] Brave

### ✅ Performance

- [ ] Page loads in < 3 seconds
- [ ] No memory leaks after multiple operations
- [ ] Animations run at 60fps
- [ ] Network requests complete in reasonable time

## 🔗 Blockchain Verification

### Etherscan Verification

For each issued certificate:

1. [ ] Copy transaction hash
2. [ ] Open Etherscan Sepolia: `https://sepolia.etherscan.io/tx/{txHash}`
3. [ ] Verify:
   - [ ] Status: Success ✓
   - [ ] From: Your wallet address
   - [ ] To: Contract address
   - [ ] Function: `issueCertificate`
   - [ ] Input data contains student name and course

### Smart Contract Interaction

Using Etherscan's Read Contract feature:

1. [ ] Go to contract page: `https://sepolia.etherscan.io/address/{contractAddress}#readContract`
2. [ ] Call `verifyCertificate` with a certificate hash
3. [ ] Verify returned data matches expected values

## 🗄️ Database Verification

### Supabase Dashboard

1. [ ] Login to Supabase dashboard
2. [ ] Navigate to Table Editor
3. [ ] Check `certificates` table:
   - [ ] New certificates appear after issuing
   - [ ] All fields populated correctly
   - [ ] `is_revoked` is `false`
   - [ ] Timestamps are correct

### SQL Queries

Run in Supabase SQL Editor:

```sql
-- Check total certificates
SELECT COUNT(*) FROM certificates;

-- View recent certificates
SELECT * FROM certificates ORDER BY created_at DESC LIMIT 10;

-- Check for duplicate certificate IDs
SELECT certificate_id, COUNT(*) 
FROM certificates 
GROUP BY certificate_id 
HAVING COUNT(*) > 1;

-- Verify data integrity
SELECT 
    COUNT(*) as total,
    COUNT(CASE WHEN certificate_hash IS NOT NULL THEN 1 END) as with_hash,
    COUNT(CASE WHEN transaction_hash IS NOT NULL THEN 1 END) as with_tx
FROM certificates;
```

## 🐛 Common Issues & Debugging

### Issue: MetaMask not connecting
**Solution**: 
- Refresh page
- Check MetaMask is unlocked
- Try disconnecting and reconnecting

### Issue: Transaction fails
**Solution**:
- Check you have enough Sepolia ETH
- Increase gas limit
- Check contract address in `.env`

### Issue: Certificate not found after issuing
**Solution**:
- Check Supabase credentials in `.env`
- Verify database tables exist
- Check browser console for errors
- Check Supabase logs

### Issue: Three.js animation not showing
**Solution**:
- Check browser supports WebGL
- Update graphics drivers
- Try different browser

### Issue: Styles not loading
**Solution**:
- Run `npm run build` and check for Tailwind errors
- Verify `tailwind.config.js` content paths
- Check `postcss.config.js` is correct

## 📊 Test Data

### Sample Test Certificates

Issue these certificates for comprehensive testing:

1. **Certificate 1**
   - Student: Alice Johnson
   - Course: Introduction to Blockchain
   - Date: 2025-01-01

2. **Certificate 2**
   - Student: Bob Smith
   - Course: Smart Contract Development
   - Date: 2025-02-15

3. **Certificate 3**
   - Student: Charlie Brown
   - Course: Web3 Development
   - Date: 2025-03-30

## ✅ Final Acceptance Criteria

The system is ready for production when:

- [ ] All manual tests pass
- [ ] No console errors
- [ ] Database queries execute successfully
- [ ] Blockchain transactions confirm
- [ ] Responsive on all screen sizes
- [ ] Works in all major browsers
- [ ] Performance is acceptable
- [ ] Error handling is robust
- [ ] Documentation is complete

## 📝 Test Results Template

```
Test Date: ___________
Tester: ___________
Browser: ___________
Resolution: ___________

Pre-Flight Checks: ☐ Pass ☐ Fail
Frontend Tests: ☐ Pass ☐ Fail
Issue Certificate: ☐ Pass ☐ Fail
Verify Certificate: ☐ Pass ☐ Fail
Responsive Design: ☐ Pass ☐ Fail
Blockchain Verification: ☐ Pass ☐ Fail
Database Verification: ☐ Pass ☐ Fail

Issues Found:
1. _________________
2. _________________

Notes:
_________________
```

---

**Happy Testing! 🧪**
