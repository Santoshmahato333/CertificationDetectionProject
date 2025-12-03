# 🚀 Deployment Checklist

Use this checklist before deploying to production.

## 📋 Pre-Deployment Checklist

### Code Quality
- [ ] All TypeScript/JavaScript errors resolved
- [ ] No console.error or console.warn in production code
- [ ] All TODO comments addressed
- [ ] Code formatted and linted
- [ ] Unused imports removed
- [ ] All functions have proper error handling

### Testing
- [ ] All manual tests passed (see TESTING.md)
- [ ] Certificate issuance works end-to-end
- [ ] Certificate verification works correctly
- [ ] Wallet connection tested in multiple browsers
- [ ] Responsive design verified on all devices
- [ ] Three.js animations working smoothly

### Security
- [ ] Private keys NOT committed to repository
- [ ] `.env` file in `.gitignore`
- [ ] Environment variables set in hosting provider
- [ ] Smart contract audited (for mainnet)
- [ ] RLS policies enabled in Supabase
- [ ] API keys rotated and secured
- [ ] CORS configured properly

### Smart Contract
- [ ] Contract compiled without warnings
- [ ] Contract deployed to testnet and tested
- [ ] Contract verified on Etherscan
- [ ] Contract address documented
- [ ] Owner/admin addresses configured
- [ ] Gas optimization performed

### Database
- [ ] All tables created
- [ ] Indexes added for performance
- [ ] Row Level Security configured
- [ ] Backup strategy in place
- [ ] Connection pooling configured
- [ ] Database migrations documented

### Frontend
- [ ] Build completes successfully (`npm run build`)
- [ ] No build warnings
- [ ] Assets optimized (images, fonts)
- [ ] Favicon configured
- [ ] Meta tags for SEO
- [ ] Social media preview cards
- [ ] Loading states for all async operations
- [ ] Error boundaries implemented

### Performance
- [ ] Page load time < 3 seconds
- [ ] Lighthouse score > 90
- [ ] Images optimized and lazy loaded
- [ ] Code splitting implemented
- [ ] Bundle size optimized
- [ ] CDN configured for static assets

### Documentation
- [ ] README.md complete and up-to-date
- [ ] SETUP_GUIDE.md accurate
- [ ] API documentation (if applicable)
- [ ] Environment variables documented
- [ ] Architecture diagram created
- [ ] Known issues documented

## 🌐 Deployment Steps

### 1. Frontend Deployment (Vercel/Netlify)

#### Option A: Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

**Vercel Configuration:**
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

**Environment Variables to Set:**
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_SEPOLIA_RPC`
- `VITE_CONTRACT_ADDRESS`

#### Option B: Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

**Netlify Configuration (netlify.toml):**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 2. Smart Contract Deployment to Mainnet

⚠️ **WARNING**: This costs real ETH! Test thoroughly on testnet first!

#### Prerequisites
- [ ] Mainnet ETH in deployment wallet (estimate 0.05-0.1 ETH for deployment)
- [ ] Etherscan API key for verification
- [ ] Mainnet RPC endpoint (Infura/Alchemy)

#### Steps

1. **Update Hardhat Config**
```javascript
// hardhat.config.cjs
networks: {
  mainnet: {
    url: process.env.MAINNET_RPC_URL,
    accounts: [process.env.MAINNET_PRIVATE_KEY],
    chainId: 1
  }
}
```

2. **Deploy to Mainnet**
```bash
npx hardhat run scripts/deploy.js --network mainnet
```

3. **Verify on Etherscan**
```bash
npx hardhat verify --network mainnet CONTRACT_ADDRESS
```

4. **Update Environment Variables**
- Update `VITE_CONTRACT_ADDRESS` with mainnet address
- Update `VITE_SEPOLIA_RPC` to mainnet RPC (or create new var)
- Redeploy frontend

### 3. Database Migration

- [ ] Backup Supabase database
- [ ] Test database connection from production
- [ ] Set up connection pooling
- [ ] Configure database backups
- [ ] Set up monitoring and alerts

### 4. Domain Configuration

- [ ] Purchase domain name
- [ ] Configure DNS records
- [ ] Set up SSL certificate (automatic with Vercel/Netlify)
- [ ] Configure custom domain in hosting provider
- [ ] Test domain resolution
- [ ] Set up www redirect

### 5. Post-Deployment

- [ ] Test all functionality in production
- [ ] Verify MetaMask connection works
- [ ] Test certificate issuance (small test transaction)
- [ ] Test certificate verification
- [ ] Check analytics tracking
- [ ] Monitor error logs
- [ ] Set up uptime monitoring

## 📊 Monitoring & Maintenance

### Set Up Monitoring

1. **Uptime Monitoring**
   - [ ] Set up UptimeRobot or similar
   - [ ] Configure alerts for downtime

2. **Error Tracking**
   - [ ] Set up Sentry or similar
   - [ ] Configure error notifications

3. **Analytics**
   - [ ] Set up Google Analytics or Plausible
   - [ ] Track key metrics (certificates issued, verified)

4. **Performance Monitoring**
   - [ ] Set up Lighthouse CI
   - [ ] Monitor Core Web Vitals

### Regular Maintenance

- [ ] Weekly: Check error logs
- [ ] Weekly: Review database performance
- [ ] Monthly: Update dependencies
- [ ] Monthly: Review and rotate API keys
- [ ] Quarterly: Smart contract security audit
- [ ] Quarterly: Review and optimize costs

## 🔄 Rollback Plan

If deployment fails:

1. **Frontend Rollback**
   ```bash
   # Vercel
   vercel rollback
   
   # Netlify
   netlify deploy --alias previous-deployment
   ```

2. **Smart Contract Rollback**
   - Cannot rollback deployed contracts
   - Deploy new version with fixes
   - Update frontend to use new contract address

3. **Database Rollback**
   - Restore from Supabase backup
   - Verify data integrity

## 🎯 Success Criteria

Deployment is successful when:

- [ ] Application accessible at production URL
- [ ] All features working as expected
- [ ] No critical errors in logs
- [ ] Performance metrics acceptable
- [ ] Security checks passed
- [ ] Monitoring and alerts configured
- [ ] Team notified of deployment

## 📞 Emergency Contacts

```
Developer: _______________
DevOps: _______________
Smart Contract Auditor: _______________
Hosting Support: _______________
```

## 📝 Deployment Log

```
Deployment Date: ___________
Deployed By: ___________
Version/Tag: ___________
Environment: Production

Frontend URL: ___________
Contract Address (Mainnet): ___________
Database: ___________

Issues Encountered:
1. _______________
2. _______________

Resolution:
1. _______________
2. _______________

Notes:
_______________
```

---

**Good luck with your deployment! 🚀**
