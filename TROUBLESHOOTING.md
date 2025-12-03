# 🔧 Troubleshooting Guide

Common issues and their solutions for the Blockchain Certificate Verification System.

---

## 🚨 Setup Issues

### Issue: `npm install` fails

**Symptoms:**
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solutions:**
1. Try with legacy peer deps:
   ```bash
   npm install --legacy-peer-deps
   ```

2. Clear npm cache:
   ```bash
   npm cache clean --force
   npm install
   ```

3. Delete `node_modules` and reinstall:
   ```bash
   Remove-Item -Recurse -Force node_modules
   Remove-Item package-lock.json
   npm install
   ```

---

### Issue: Environment variables not loading

**Symptoms:**
- `undefined` values in application
- "Supabase credentials not found"
- Contract address errors

**Solutions:**
1. Check `.env` file exists in project root
2. Verify variable names have `VITE_` prefix (for Vite)
3. Restart dev server after changing `.env`:
   ```bash
   # Stop dev server (Ctrl+C)
   npm run dev
   ```

4. Check for typos in variable names:
   ```env
   # Correct
   VITE_SUPABASE_URL=https://...
   
   # Wrong
   VITE_SUPABASE-URL=https://...  # Don't use hyphens
   SUPABASE_URL=https://...       # Missing VITE_ prefix
   ```

---

## 🦊 MetaMask Issues

### Issue: MetaMask not detected

**Symptoms:**
- "Please install MetaMask!" alert
- Connect wallet button not working

**Solutions:**
1. Install MetaMask extension from https://metamask.io
2. Refresh the page after installation
3. Check if extension is enabled:
   - Chrome: `chrome://extensions`
   - Firefox: `about:addons`
4. Try opening in incognito/private mode (with extension enabled)

---

### Issue: Wrong network error

**Symptoms:**
- "Please switch to Sepolia testnet" message
- Transactions fail with network error

**Solutions:**

1. **Auto-switch (recommended):**
   - Click "Connect Wallet"
   - MetaMask will prompt to switch networks
   - Click "Switch Network"

2. **Manual switch:**
   - Open MetaMask
   - Click network dropdown at top
   - Select "Sepolia Test Network"

3. **If Sepolia not in list:**
   Add manually:
   - Network Name: `Sepolia Testnet`
   - RPC URL: `https://sepolia.infura.io/v3/YOUR_KEY`
   - Chain ID: `11155111`
   - Currency: `ETH`
   - Block Explorer: `https://sepolia.etherscan.io`

---

### Issue: Insufficient funds

**Symptoms:**
- Transaction fails
- "Insufficient funds for gas"

**Solutions:**
1. Get free Sepolia ETH from faucets:
   - https://sepoliafaucet.com/
   - https://faucet.sepolia.dev/
   - https://www.alchemy.com/faucets/ethereum-sepolia

2. Wait 24 hours between faucet requests
3. Check balance in MetaMask
4. Verify you're on Sepolia network (not mainnet!)

---

### Issue: Transaction stuck/pending

**Symptoms:**
- Transaction shows "Pending..." indefinitely
- Cannot send new transactions

**Solutions:**
1. Speed up transaction:
   - Open MetaMask
   - Click on pending transaction
   - Click "Speed Up"
   - Increase gas fee
   - Confirm

2. Cancel transaction:
   - Click on pending transaction
   - Click "Cancel"
   - Confirm cancellation

3. Reset account (last resort):
   - MetaMask → Settings → Advanced
   - Click "Reset Account"
   - ⚠️ This clears transaction history but not funds

---

## 🔗 Blockchain Issues

### Issue: Smart contract not deployed

**Symptoms:**
- "Contract deployed at: undefined"
- Deployment script errors

**Solutions:**
1. Check you have Sepolia ETH in wallet
2. Verify `.env` configuration:
   ```env
   SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
   PRIVATE_KEY=your_private_key
   ```

3. Test RPC connection:
   ```bash
   npx hardhat console --network sepolia
   ```

4. Try deploying again:
   ```bash
   npm run deploy
   ```

---

### Issue: Contract interaction fails

**Symptoms:**
- "Transaction reverted"
- "Execution reverted"

**Common Causes & Solutions:**

1. **Not authorized issuer:**
   - Only contract owner can issue initially
   - Use the same wallet that deployed the contract
   - Or authorize issuer via `authorizeIssuer()` function

2. **Duplicate certificate:**
   - Each certificate hash must be unique
   - Check if certificate already exists

3. **Wrong function parameters:**
   - Verify hash format (bytes32)
   - Check string encoding
   - Ensure correct parameter order

4. **Gas limit too low:**
   - Increase gas limit in MetaMask
   - Typical: 200,000 - 300,000 gas

---

### Issue: Transaction confirmed but not visible

**Symptoms:**
- MetaMask shows success
- Certificate not in database
- Verification fails

**Solutions:**
1. Check Etherscan for transaction:
   ```
   https://sepolia.etherscan.io/tx/{transaction_hash}
   ```

2. Verify contract event was emitted:
   - Look for "CertificateIssued" event in Etherscan
   - Check event parameters match input

3. Check database connection (see Database Issues)

4. Verify contract address in `.env` matches deployment

---

## 🗄️ Database Issues

### Issue: Cannot connect to Supabase

**Symptoms:**
- "Error fetching certificate"
- Network errors in console
- 401/403 errors

**Solutions:**
1. Verify Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGc...
   ```

2. Check Supabase project status:
   - Login to https://supabase.com
   - Verify project is active
   - Check for service outages

3. Test connection:
   ```javascript
   // In browser console
   console.log(import.meta.env.VITE_SUPABASE_URL);
   ```

4. Check CORS settings in Supabase:
   - Settings → API
   - Allowed origins should include your domain

---

### Issue: Database tables not found

**Symptoms:**
- "relation 'certificates' does not exist"
- 42P01 error code

**Solutions:**
1. Run database setup SQL:
   - Open Supabase SQL Editor
   - Copy content from `database/setup.sql`
   - Click "Run"

2. Verify tables exist:
   ```sql
   SELECT tablename FROM pg_tables 
   WHERE schemaname = 'public';
   ```

3. Check table permissions:
   ```sql
   -- Enable RLS
   ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
   
   -- Create policy
   CREATE POLICY "Enable read access for all users"
   ON certificates FOR SELECT USING (true);
   ```

---

### Issue: Certificate data not saving

**Symptoms:**
- Blockchain transaction succeeds
- Database insert fails
- Error in console

**Solutions:**
1. Check database schema matches code:
   - Column names correct?
   - Data types match?
   - Required fields provided?

2. Verify RLS policies:
   ```sql
   -- Check existing policies
   SELECT * FROM pg_policies WHERE tablename = 'certificates';
   ```

3. Check for unique constraint violations:
   ```sql
   -- Find duplicate certificate IDs
   SELECT certificate_id, COUNT(*) 
   FROM certificates 
   GROUP BY certificate_id 
   HAVING COUNT(*) > 1;
   ```

4. Review Supabase logs:
   - Supabase Dashboard → Logs
   - Filter by error level

---

## 🎨 Frontend Issues

### Issue: Page blank/white screen

**Symptoms:**
- Nothing renders
- Console shows errors

**Solutions:**
1. Check browser console for errors (F12)

2. Common errors:
   ```
   Error: Cannot read property 'map' of undefined
   → Check data fetching logic
   
   Error: useEffect has missing dependencies
   → Add dependencies to useEffect array
   
   Error: React is not defined
   → Add import React from 'react'
   ```

3. Verify all imports are correct:
   ```javascript
   // Correct
   import { useState } from 'react';
   import Header from './components/Header';
   
   // Wrong
   import { useState } from 'React';  // Capital R
   import Header from './Header';     // Wrong path
   ```

---

### Issue: Styles not loading

**Symptoms:**
- No styling
- Default browser styles
- Tailwind classes not working

**Solutions:**
1. Verify Tailwind is set up:
   ```bash
   npm run dev
   ```
   Check for Tailwind build errors

2. Check `tailwind.config.js` content paths:
   ```javascript
   content: [
     "./index.html",
     "./src/**/*.{js,ts,jsx,tsx}",  // Must include all files
   ],
   ```

3. Verify CSS import in `main.jsx`:
   ```javascript
   import './index.css'  // Must be present
   ```

4. Check `index.css` has Tailwind directives:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

---

### Issue: Three.js animation not showing

**Symptoms:**
- Blank space where animation should be
- WebGL errors

**Solutions:**
1. Check WebGL support:
   - Visit: https://get.webgl.org/
   - Should show spinning cube

2. Update graphics drivers

3. Try different browser

4. Check console for Three.js errors

5. Verify Three.js import:
   ```javascript
   import * as THREE from 'three';  // Correct
   ```

---

### Issue: Router not working

**Symptoms:**
- 404 on page refresh
- Routes don't change
- Navigation broken

**Solutions:**
1. Verify BrowserRouter setup:
   ```javascript
   import { BrowserRouter as Router } from 'react-router-dom';
   
   <Router>
     <Routes>
       <Route path="/" element={<Home />} />
     </Routes>
   </Router>
   ```

2. For production (Netlify):
   Create `public/_redirects`:
   ```
   /*    /index.html   200
   ```

3. For production (Vercel):
   Create `vercel.json`:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

---

## 📦 Build Issues

### Issue: Build fails

**Symptoms:**
```
npm run build fails
Type errors
Import errors
```

**Solutions:**
1. Check for unused imports:
   ```javascript
   // Remove unused imports
   import { useState } from 'react';  // If not used, remove
   ```

2. Fix type errors:
   ```javascript
   // Add proper types/checks
   const account = await getCurrentAccount();
   if (!account) return;  // Add null check
   ```

3. Clean build:
   ```bash
   Remove-Item -Recurse -Force dist
   npm run build
   ```

4. Check for environment variable issues:
   - Build system may need variables set differently
   - Vercel/Netlify: Set in dashboard
   - Local: Check `.env` exists

---

## 🔍 Debugging Tips

### Enable Verbose Logging

1. **Browser Console:**
   ```javascript
   // Add to components
   console.log('State:', state);
   console.log('Props:', props);
   ```

2. **Web3 Debug:**
   ```javascript
   // In web3Config.js
   web3.eth.getBlockNumber().then(console.log);
   ```

3. **Hardhat Console:**
   ```bash
   npx hardhat console --network sepolia
   ```
   ```javascript
   const [owner] = await ethers.getSigners();
   console.log(owner.address);
   ```

### Check Application State

1. **React DevTools:**
   - Install React DevTools extension
   - Inspect component props/state
   - Track re-renders

2. **Redux DevTools** (if using Redux):
   - Monitor state changes
   - Time-travel debugging

### Network Debugging

1. **Browser Network Tab:**
   - Check failed requests
   - Verify API responses
   - Check request headers

2. **Supabase Logs:**
   - Dashboard → Logs
   - Filter by level/time
   - Check SQL queries

---

## 🆘 Still Having Issues?

### Checklist Before Asking for Help

- [ ] Checked browser console for errors
- [ ] Verified all environment variables
- [ ] Confirmed MetaMask is connected
- [ ] Checked network (Sepolia)
- [ ] Verified contract is deployed
- [ ] Database tables exist
- [ ] Tried in different browser
- [ ] Cleared cache and refreshed
- [ ] Restarted dev server
- [ ] Checked this troubleshooting guide

### Information to Provide

When reporting issues, include:

1. **Error Message:**
   ```
   Exact error text from console
   ```

2. **Steps to Reproduce:**
   - What did you do?
   - What happened?
   - What did you expect?

3. **Environment:**
   - OS: Windows/Mac/Linux
   - Browser: Chrome/Firefox/etc
   - Node version: `node --version`
   - npm version: `npm --version`

4. **Configuration:**
   - Network: Sepolia/Mainnet
   - Wallet address (public only)
   - Contract address
   - Transaction hash (if applicable)

5. **Screenshots:**
   - Console errors
   - MetaMask popups
   - Application state

---

## 📚 Additional Resources

- [Hardhat Troubleshooting](https://hardhat.org/troubleshooting/)
- [MetaMask Support](https://metamask.zendesk.com/)
- [Supabase Docs](https://supabase.com/docs)
- [React Error Decoder](https://react.dev/errors)
- [Web3.js Documentation](https://web3js.readthedocs.io/)

---

**Remember: Most issues can be solved by:**
1. Reading error messages carefully
2. Checking configuration
3. Restarting services
4. Clearing cache

**Happy debugging! 🐛🔧**
