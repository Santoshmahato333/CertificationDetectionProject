# 🏗️ System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                     (React + Tailwind CSS)                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │    Header    │  │     Home     │  │    Issue     │        │
│  │  Component   │  │   Component  │  │ Certificate  │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐                           │
│  │    Verify    │  │    Three.js  │                           │
│  │ Certificate  │  │  Animation   │                           │
│  └──────────────┘  └──────────────┘                           │
│                                                                 │
└────────────┬────────────────────────────────────┬──────────────┘
             │                                    │
             │                                    │
             ▼                                    ▼
┌────────────────────────────┐     ┌─────────────────────────────┐
│      WEB3 LAYER            │     │     DATABASE LAYER          │
│    (Web3.js + MetaMask)    │     │       (Supabase)            │
├────────────────────────────┤     ├─────────────────────────────┤
│                            │     │                             │
│  • Wallet Connection       │     │  • Certificate Storage      │
│  • Network Detection       │     │  • Issuer Management        │
│  • Transaction Signing     │     │  • Quick Lookups            │
│  • Contract Interaction    │     │  • Data Validation          │
│  • Hash Generation         │     │  • Query Optimization       │
│                            │     │                             │
└────────────┬───────────────┘     └──────────────┬──────────────┘
             │                                    │
             │                                    │
             ▼                                    │
┌────────────────────────────┐                   │
│   ETHEREUM BLOCKCHAIN      │                   │
│    (Sepolia Testnet)       │                   │
├────────────────────────────┤                   │
│                            │                   │
│  Smart Contract:           │                   │
│  CertificateVerification   │                   │
│                            │                   │
│  • issueCertificate()      │                   │
│  • verifyCertificate()     │                   │
│  • revokeCertificate()     │                   │
│  • authorizeIssuer()       │                   │
│                            │                   │
└────────────────────────────┘                   │
             │                                    │
             │                                    │
             └────────────────┬───────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │  DATA INTEGRITY  │
                    │   VERIFICATION   │
                    └──────────────────┘
```

## Component Interaction Flow

### 📝 Certificate Issuance Flow

```
1. USER ACTION
   │
   ├─► Fill form (Student Name, Course, Date)
   │
   ├─► Click "Issue Certificate"
   │
   ▼

2. FRONTEND PROCESSING
   │
   ├─► Generate unique Certificate ID
   │   (Format: CERT-timestamp-random)
   │
   ├─► Create certificate hash
   │   (SHA3: studentName + course + date + certId)
   │
   ▼

3. WALLET INTERACTION
   │
   ├─► Request MetaMask connection
   │
   ├─► Get user's wallet address
   │
   ├─► Verify network (Sepolia)
   │
   ▼

4. BLOCKCHAIN TRANSACTION
   │
   ├─► Call issueCertificate(hash, name, course)
   │
   ├─► User confirms in MetaMask
   │
   ├─► Transaction sent to Sepolia network
   │
   ├─► Wait for confirmation
   │
   ├─► Receive transaction hash
   │
   ▼

5. DATABASE STORAGE
   │
   ├─► Insert certificate record
   │   • certificate_hash
   │   • certificate_id
   │   • student_name
   │   • course
   │   • date_issued
   │   • issuer_address
   │   • transaction_hash
   │
   ▼

6. USER FEEDBACK
   │
   ├─► Display success message
   │
   ├─► Show certificate ID
   │
   ├─► Generate QR code
   │
   ├─► Provide verification link
   │
   └─► Link to Etherscan
```

### ✅ Certificate Verification Flow

```
1. USER INPUT
   │
   ├─► Enter Certificate ID
   │   OR
   ├─► Scan QR Code
   │
   ├─► Click "Verify"
   │
   ▼

2. DATABASE QUERY
   │
   ├─► SELECT * FROM certificates
   │   WHERE certificate_id = input
   │
   ├─► Check if certificate exists
   │
   ▼

3. BLOCKCHAIN VERIFICATION
   │
   ├─► Call verifyCertificate(hash)
   │
   ├─► Retrieve blockchain data:
   │   • studentName
   │   • course
   │   • dateIssued
   │   • issuer
   │   • isValid
   │   • isRevoked
   │
   ▼

4. DATA COMPARISON
   │
   ├─► Compare database vs blockchain:
   │   • Student name match?
   │   • Course match?
   │   • Not revoked?
   │   • Valid on blockchain?
   │
   ▼

5. RESULT DISPLAY
   │
   ├─► If VALID:
   │   ├─► Show 3D animation
   │   ├─► Display green checkmark
   │   ├─► Show all certificate details
   │   └─► Link to Etherscan
   │
   ├─► If NOT FOUND:
   │   └─► Show yellow warning
   │
   └─► If INVALID:
       └─► Show red error with reason
```

## Data Flow Diagram

```
┌──────────────┐
│     User     │
└───────┬──────┘
        │
        │ (1) Interact with UI
        ▼
┌─────────────────────┐
│   React Frontend    │
│  (Vite Dev Server)  │
└─────┬───────┬───────┘
      │       │
      │       │ (2) Web3 Call
      │       ▼
      │   ┌────────────────┐
      │   │   MetaMask     │
      │   │  (Browser)     │
      │   └────────┬───────┘
      │            │
      │            │ (3) Sign Transaction
      │            ▼
      │   ┌─────────────────────┐
      │   │  Ethereum Network   │
      │   │    (Sepolia)        │
      │   │                     │
      │   │  Smart Contract:    │
      │   │  0x123...abc        │
      │   └────────┬────────────┘
      │            │
      │            │ (4) Event Emitted
      │            ▼
      │   [Transaction Confirmed]
      │            │
      │            │ (5) Return tx hash
      │            └─────────────┐
      │                          │
      │ (6) Save to database     │
      ▼                          │
┌─────────────────┐             │
│    Supabase     │             │
│   (PostgreSQL)  │             │
│                 │             │
│  • certificates │             │
│  • issuers      │             │
└─────────┬───────┘             │
          │                     │
          │ (7) Confirm saved   │
          └─────────────────────┤
                                │
                                │ (8) Display result
                                ▼
                         ┌─────────────┐
                         │    User     │
                         └─────────────┘
```

## Technology Stack Layers

```
┌─────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                   │
├─────────────────────────────────────────────────────────┤
│  React 18  │  React Router  │  Tailwind CSS  │ Three.js │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                   APPLICATION LAYER                     │
├─────────────────────────────────────────────────────────┤
│     Component Logic  │  State Management  │  Routing    │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                   INTEGRATION LAYER                     │
├─────────────────────────────────────────────────────────┤
│        Web3.js        │      Supabase Client            │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                  INFRASTRUCTURE LAYER                   │
├─────────────────────────────────────────────────────────┤
│   Ethereum Network    │    PostgreSQL Database          │
│    (Blockchain)       │       (Supabase)                │
└─────────────────────────────────────────────────────────┘
```

## Security Architecture

```
┌─────────────────────────────────────────────────────┐
│                  SECURITY LAYERS                    │
└─────────────────────────────────────────────────────┘

LAYER 1: Frontend Security
  ├─► Input Validation
  ├─► XSS Protection (React automatic escaping)
  ├─► CORS Configuration
  └─► Environment Variable Protection

LAYER 2: Wallet Security
  ├─► MetaMask Integration (no private key exposure)
  ├─► Transaction Signing (user approval required)
  ├─► Network Verification (Sepolia check)
  └─► Account Change Detection

LAYER 3: Smart Contract Security
  ├─► Access Control (onlyOwner, onlyAuthorizedIssuer)
  ├─► Data Immutability (blockchain storage)
  ├─► Event Logging (transparent audit trail)
  └─► Reentrancy Protection

LAYER 4: Database Security
  ├─► Row Level Security (RLS)
  ├─► API Key Protection
  ├─► SQL Injection Prevention
  └─► Encrypted Connections (SSL/TLS)

LAYER 5: Data Integrity
  ├─► Hash Verification (SHA3)
  ├─► Blockchain vs Database Comparison
  ├─► Certificate ID Uniqueness
  └─► Revocation Status Tracking
```

## Deployment Architecture

```
┌────────────────────────────────────────────────────────┐
│                   PRODUCTION SETUP                     │
└────────────────────────────────────────────────────────┘

Frontend (Vercel/Netlify)
  ├─► CDN Distribution
  ├─► SSL Certificate (HTTPS)
  ├─► Environment Variables
  ├─► Build Optimization
  └─► Automatic Deployments

Smart Contract (Ethereum Mainnet/Sepolia)
  ├─► Immutable Deployment
  ├─► Etherscan Verification
  ├─► Gas Optimization
  └─► Event Indexing

Database (Supabase)
  ├─► PostgreSQL Instance
  ├─► Connection Pooling
  ├─► Automatic Backups
  ├─► Row Level Security
  └─► API Rate Limiting

Monitoring
  ├─► Error Tracking (Sentry)
  ├─► Uptime Monitoring
  ├─► Performance Monitoring
  └─► Analytics
```

## File Structure Mapping

```
Project Root
│
├── Frontend Assets
│   ├── index.html ────────────► Entry HTML
│   └── src/
│       ├── main.jsx ──────────► React Entry Point
│       ├── App.jsx ───────────► Main App Component
│       ├── index.css ─────────► Global Styles
│       ├── components/ ───────► React Components
│       ├── utils/ ────────────► Helper Functions
│       └── contracts/ ────────► Contract ABIs
│
├── Smart Contracts
│   └── contracts/
│       └── CertificateVerification.sol
│
├── Deployment
│   └── scripts/
│       └── deploy.js ─────────► Hardhat Deployment
│
├── Database
│   └── database/
│       └── setup.sql ─────────► Schema Definition
│
├── Configuration
│   ├── .env ──────────────────► Environment Variables
│   ├── hardhat.config.cjs ────► Hardhat Config
│   ├── vite.config.js ────────► Vite Config
│   ├── tailwind.config.js ────► Tailwind Config
│   └── package.json ──────────► Dependencies
│
└── Documentation
    ├── README.md
    ├── SETUP_GUIDE.md
    ├── TESTING.md
    ├── DEPLOYMENT.md
    ├── PROJECT_SUMMARY.md
    └── ARCHITECTURE.md ───────► This File
```

## API Endpoints

### Web3 Contract Methods

```javascript
// Read Methods (no gas cost)
verifyCertificate(bytes32 hash)
  → returns (string, string, uint256, address, bool, bool)

isAuthorizedIssuer(address issuer)
  → returns (bool)

// Write Methods (requires gas)
issueCertificate(bytes32 hash, string name, string course)
  → emits CertificateIssued event

revokeCertificate(bytes32 hash)
  → emits CertificateRevoked event

authorizeIssuer(address issuer)
  → emits IssuerAuthorized event
```

### Supabase Database Functions

```javascript
// Certificates
insertCertificate(certificateData)
getCertificateById(certificateId)
getCertificateByHash(certificateHash)
revokeCertificate(certificateId)
getCertificatesByIssuer(issuerAddress)

// All operations use PostgreSQL with row-level security
```

---

**This architecture ensures:**
- ✅ Scalability
- ✅ Security
- ✅ Maintainability
- ✅ Performance
- ✅ Transparency
